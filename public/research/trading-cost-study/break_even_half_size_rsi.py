"""Solve the extra execution cost at which half-size RSI matches Treasury cash."""
import argparse
from pathlib import Path

import numpy as np
import pandas as pd

from backtest_peer_portfolio import INITIAL_CASH

LOW, HIGH = 3, 5


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--equity", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    equity = pd.read_csv(args.equity, index_col=0, parse_dates=True)
    equity = equity[["Treasury cash", f"Half-size RSI +{LOW} bp", f"Half-size RSI +{HIGH} bp"]]
    equity.columns = ["cash", "low", "high"]
    assert equity.index.is_monotonic_increasing and equity.index.is_unique
    assert equity["low"].ge(equity["high"] - 1e-9).all()
    previous = equity.shift(fill_value=INITIAL_CASH)

    def stats(path, label):
        start = previous.loc[path.index[0]]
        end = path.iloc[-1]
        returns = end / start - 1
        cash_factor = end.cash / start.cash
        # Fixed fills, proportional costs, and linear interest make dollar
        # equity affine in the added fee. Relative ending wealth incorporates
        # the effect of fees already paid before the start of each year.
        cash_aligned = end - start * cash_factor
        sensitivity = (cash_aligned.high - cash_aligned.low) / (HIGH - LOW)
        assert sensitivity < 0
        hurdle = LOW - cash_aligned.low / sensitivity
        return dict(period=label, treasury_cash_return=returns.cash,
                    return_extra_3bp=returns.low, return_extra_5bp=returns.high,
                    excess_return_extra_3bp=returns.low-returns.cash,
                    excess_return_extra_5bp=returns.high-returns.cash,
                    break_even_added_bps_per_side=hurdle)

    table = pd.DataFrame([stats(equity, "Full period"), *[
        stats(group, str(year)) for year, group in equity.groupby(equity.index.year)
    ]])
    hurdle = table.loc[0, "break_even_added_bps_per_side"]
    terminal = equity.iloc[-1]
    check = terminal.low + (terminal.high - terminal.low) * (hurdle - LOW) / (HIGH - LOW)
    np.testing.assert_allclose(check, terminal.cash, atol=1e-9)
    args.output.mkdir(parents=True, exist_ok=True)
    table.to_csv(args.output / "break_even_and_annual_returns.csv", index=False)
    print(table.to_string(index=False))
    print(f"Full-period break-even: +{hurdle:.4f} bp/side above base execution; ending balance ${check:,.2f}.")


if __name__ == "__main__":
    main()
