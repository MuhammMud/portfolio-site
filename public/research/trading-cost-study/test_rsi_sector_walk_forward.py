"""Annual paired sector and ticker holdouts for the frozen stressed RSI policies."""
import argparse
import json
from pathlib import Path
from types import SimpleNamespace

import numpy as np
import pandas as pd

from backtest import exit_order
from backtest_peer_portfolio import CAP, COST, INITIAL_CASH, RISK, RULE
from benchmark_sequence_cash import cash_rate_series
from forward_rsi_sector_filter import OUT as FORWARD, ROOT, sha
from match_stressed_rsi_drawdown import drawdown, scale_orders
from sector_forward_paper import setup_signals
from stress_rsi_sector_filter import signals_for_delay, surcharge, summarize
from test_rsi_sector_filter import COLS, DAILY, etf_features, fit_payoff, score_payoff
from test_stock_entry_transfer import RSI

POLICIES = [RSI, DAILY]


def replay_with_missing_bars(history, masks, dates, risk_cap):
    """Use the standard portfolio rules with explicit halt and missing-bar handling."""
    universe = {ticker: frame[["Open", "High", "Low", "Close", "atr14"]].to_numpy()
                for ticker, frame in history.items()}
    sessions = {}
    for ticker, mask in masks.items():
        for day in np.flatnonzero(mask):
            sessions.setdefault(day, []).append(ticker)
    cash, positions, pending = INITIAL_CASH, {}, {}
    marks, ledger, curve, gaps = {}, [], [], []
    for i, date in enumerate(dates):
        session = date.date().isoformat()
        active = {ticker: universe[ticker][i] for ticker in dict.fromkeys((*positions, *pending))}
        equity_at_open = cash + sum(
            t["shares"] * (active[ticker][0] if np.isfinite(active[ticker][0]) else marks[ticker])
            for ticker, t in positions.items()
        )
        orders = {}
        for ticker, (signal_date, atr) in pending.items():
            bar = active[ticker]
            if not np.isfinite(bar[:4]).all():
                continue
            entry = bar[0] * (1 + COST)
            stop = entry - RULE["stop_atr"] * atr
            risk = 1 - stop * (1 - COST) / entry
            dollars = equity_at_open * min(CAP, RISK / risk)
            orders[ticker] = (signal_date, entry, stop, entry + RULE["target_atr"] * atr, dollars, risk)
        if orders:
            risk_dollars = sum(t["planned_risk_dollars"] for t in positions.values())
            risk_budget = max(0., risk_cap * equity_at_open - risk_dollars)
            scale = min(1., max(cash, 0) / sum(t[4] for t in orders.values()),
                        risk_budget / sum(t[4] * t[5] for t in orders.values()))
            for ticker, (signal_date, entry, stop, target, dollars, risk) in orders.items():
                dollars *= scale
                if dollars > 0:
                    cash -= dollars
                    positions[ticker] = dict(ticker=ticker, signal_date=signal_date, entry_date=session,
                                             entry_fill=entry, stop=stop, target=target, shares=dollars/entry,
                                             invested=dollars, allocation=dollars/equity_at_open, dividends=0.,
                                             holding_sessions=0, planned_risk_dollars=dollars*risk)
        for ticker, trade in list(positions.items()):
            trade["holding_sessions"] += 1
            op, high, low, close, _ = active[ticker]
            if not np.isfinite([op, high, low, close]).all():
                gaps.append(dict(ticker=ticker, date=session, signal_date=trade["signal_date"],
                                 shares=trade["shares"], last_close=marks[ticker]))
                continue
            marks[ticker] = close
            if trade["holding_sessions"] > RULE["max_hold"]:
                price, reason = op, "time_after_missing_bar"
            else:
                price, reason = exit_order(SimpleNamespace(Open=op, High=high, Low=low, Close=close),
                                           trade, RULE["max_hold"])
            if reason is None:
                continue
            fill = price * (1 - COST)
            if reason.startswith("target"):
                fill = max(trade["target"], fill)
            proceeds = trade["shares"] * fill
            cash += proceeds
            pnl = proceeds - trade["invested"]
            ledger.append(dict(trade, exit_date=session, exit_fill=fill, exit_reason=reason,
                               pnl=pnl, net_return=pnl / trade["invested"]))
            del positions[ticker]
        pending = {ticker: (session, universe[ticker][i, 4])
                   for ticker in sessions.get(i, []) if ticker not in positions}
        equity = cash + sum(t["shares"] * marks[ticker] for ticker, t in positions.items())
        curve.append((equity, cash))
    terminal_mark = sum(t["shares"] * marks[ticker] for ticker, t in positions.items()
                        if not np.isfinite(universe[ticker][-1, :4]).all())
    return pd.DataFrame(ledger), pd.DataFrame(curve, index=dates, columns=["equity", "cash"]), positions, gaps, terminal_mark


def score_folds(entries, signals, history, calibration_years, target):
    keys = ["signal_date", "sector"]
    labels = entries.loc[entries.rsi_filter_pass].merge(
        history, on=keys, how="left", suffixes=("_entry", ""), validate="many_to_one"
    ).dropna(subset=COLS)
    signals = signals.merge(history, on=keys, how="left", validate="many_to_one")
    signals[DAILY] = True
    signals["etf_score"] = np.nan
    signals["cutoff"] = np.nan
    audit = []
    for (year, sector), fold in signals.groupby([signals.signal_date.dt.year, "sector"]):
        test_start = pd.Timestamp(year=year, month=1, day=1)
        validation_start = test_start - pd.DateOffset(years=calibration_years)
        others = labels.loc[labels.sector.ne(sector) & ~labels.ticker.isin(fold.ticker)]
        train = others.loc[others.exit_date.lt(validation_start)]
        val = others.loc[others.signal_date.ge(validation_start) & others.exit_date.lt(test_start)]
        assert not set(fold.ticker).intersection(train.ticker) and not set(fold.ticker).intersection(val.ticker)
        model = fit_payoff(train)
        cutoff = np.quantile(score_payoff(val, model), 1-target)
        scores = score_payoff(fold, model)
        keep = fold[COLS].isna().any(axis=1) | (scores >= cutoff)
        signals.loc[fold.index, DAILY] = keep
        signals.loc[fold.index, "etf_score"] = scores
        signals.loc[fold.index, "cutoff"] = cutoff
        audit.append(dict(year=year, sector=sector, train_setups=len(train), validation_setups=len(val),
                          test_setups=len(fold), heldout_tickers=fold.ticker.nunique(), retained=keep.sum(),
                          validation_start=validation_start, latest_train_exit=train.exit_date.max(),
                          latest_validation_exit=val.exit_date.max(), cutoff=cutoff,
                          missing_inputs=fold[COLS].isna().any(axis=1).sum()))
    signals[RSI] = True
    return signals, pd.DataFrame(audit)


def portfolio_results(cfg, parent, signals, history, dates, cash):
    bank = INITIAL_CASH * (1 + cash).cumprod()
    rows, annual, curves, fills, data_gaps = [], [], {"Treasury cash": bank}, [], []
    for name in POLICIES:
        orders = signals.loc[signals[name]]
        delay = cfg["delay_sessions"]
        scale = cfg["position_scales"][name]
        books, masks, past_cutoff, missing_opens = signals_for_delay(orders, history, dates, delay)
        trades, daily, opened, gaps, terminal_mark = replay_with_missing_bars(
            books, masks, dates, parent["shared_risk_cap"]
        )
        data_gaps.extend(dict(gap, policy=name) for gap in gaps)
        assert daily.equity.notna().all()
        paid = pd.concat([trades.assign(still_open=False), pd.DataFrame(opened.values()).assign(still_open=True)],
                         ignore_index=True)
        queue = dates.get_indexer(pd.to_datetime(paid.signal_date))
        assert (queue >= delay).all()
        assert (dates.get_indexer(pd.to_datetime(paid.entry_date)) == queue + 1).all()
        paid["original_signal_date"] = dates[queue - delay]
        paid = paid.merge(orders[["ticker", "signal_date", "sector"]],
                          left_on=["ticker", "original_signal_date"], right_on=["ticker", "signal_date"],
                          suffixes=("_queue", ""), how="left", validate="one_to_one")
        assert paid.sector.notna().all()
        fills.append(paid.assign(policy=name, scaled_invested=paid.invested * scale))
        for bps in cfg["added_bps_per_side"]:
            unscaled, _, _ = surcharge(trades, daily, opened, cash, bps)
            equity = scale_orders(unscaled, bank, scale)
            metrics = summarize(equity, cash, pd.Series(dtype=float))
            metrics.pop("precision")
            zero_recovery = equity.copy()
            zero_recovery.iloc[-1] -= terminal_mark * scale
            rows.append(dict(policy=name, added_bps_per_side=bps, size=scale, signals=len(orders),
                             closed_trades=len(trades), open_positions=len(opened), cutoff_signals=past_cutoff,
                             missing_open_signals=missing_opens, holding_gap_sessions=len(gaps),
                             unresolved_mark_dollars=terminal_mark*scale,
                             zero_recovery_return=zero_recovery.iloc[-1]/INITIAL_CASH-1,
                             zero_recovery_drawdown=drawdown(zero_recovery), **metrics))
            curves[f"{name} +{bps} bp"] = equity
            prior = equity.shift(fill_value=INITIAL_CASH)
            for year, path in equity.groupby(equity.index.year):
                annual_nav = path / prior.loc[path.index[0]] * INITIAL_CASH
                end_return = annual_nav.iloc[-1] / INITIAL_CASH - 1
                cash_return = (1 + cash.loc[path.index]).prod() - 1
                annual.append(dict(policy=name, added_bps_per_side=bps, year=year, sessions=len(path),
                                   return_net=end_return, max_drawdown=drawdown(annual_nav),
                                   return_above_cash=end_return-cash_return, treasury_cash_return=cash_return))
    return pd.DataFrame(rows), pd.DataFrame(annual), pd.DataFrame(curves), pd.concat(fills, ignore_index=True), pd.DataFrame(data_gaps)


def pair(table, keys):
    base = table.loc[table.policy.eq(RSI), keys + ["return_net", "max_drawdown"]]
    table = table.merge(base, on=keys, suffixes=("", "_rsi"), validate="many_to_one")
    table["return_difference_vs_rsi"] = table.return_net - table.return_net_rsi
    table["drawdown_difference_vs_rsi"] = table.max_drawdown - table.max_drawdown_rsi
    return table


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("source", "dataset", "rates", "output"):
        parser.add_argument(f"--{name}", type=Path, required=True)
    args = parser.parse_args()
    cfg = json.loads((args.output / "protocol.json").read_text())
    parent = json.loads((FORWARD / "config.json").read_text())
    if any(sha(ROOT / name) != digest for name, digest in parent["code_sha256"].items()):
        raise ValueError("The frozen sector-filter dependencies changed.")
    start = f'{cfg["first_evaluation_year"]}-01-01'
    end = pd.Timestamp(cfg["last_evaluation_session"])
    _, dates, history, candidates, unclassified = setup_signals(
        args.source, parent | {"signal_start": start}, end, score_atr=False
    )
    assert dates[-1] == end and not candidates.duplicated(["ticker", "signal_date"]).any()
    etfs = etf_features(args.source)
    data = pd.read_csv(args.dataset, parse_dates=["signal_date", "entry_date", "exit_date"])
    data = data.loc[data.signal_date.ge(cfg["training_history_starts"])]
    signals, folds = score_folds(data, candidates, etfs, cfg["validation_years"], cfg["daily_filter_target_acceptance"])
    print(f"Built {len(signals):,} close-time RSI signals; skipped {unclassified} unclassified signals.", flush=True)
    yields = pd.read_csv(args.rates, index_col=0, parse_dates=True).DGS3MO.dropna().sort_index() / 100
    prev = etfs.loc[etfs.signal_date.lt(dates[0]), "signal_date"].max()
    cash = cash_rate_series(yields, dates, prev)
    full, yearly, curves, fills, data_gaps = portfolio_results(cfg, parent, signals, history, dates, cash)
    full = pair(full, ["added_bps_per_side"])
    yearly = pair(yearly, ["added_bps_per_side", "year"])
    for table, name in [(full, "comparison"), (yearly, "by_year"), (folds, "fold_audit"),
                        (curves, "daily_equity"), (fills, "executions"), (signals, "signals"),
                        (data_gaps, "holding_data_gaps")]:
        table.to_csv(args.output / f"{name}.csv", index=name == "daily_equity")
    print(full.to_string(index=False))
    print(yearly[["policy", "added_bps_per_side", "year", "return_net", "max_drawdown"]].to_string(index=False))


if __name__ == "__main__":
    main()
