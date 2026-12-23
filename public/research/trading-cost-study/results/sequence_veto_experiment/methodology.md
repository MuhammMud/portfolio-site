# Three-way sequence experiment

Compare the ATR-only logistic regression, a supervised LSTM, and the same LSTM with masked pretraining. All models predict a net trade loss of at least 5% for RSI-qualified SMA20 setups with complete 60-session histories. The deployed forward baseline is separate.

Every fold leaves out the test sector and its test tickers during training, pretraining, stopping, and threshold calibration. Fit on outcomes completed before 2021. Use 2021 outcomes to select the LSTM epoch and 2022–2023 to calibrate a 10% veto target. Evaluate 2024–2026. The later dates have been explored in earlier research, so this is not fresh prospective evidence.

Use one unidirectional LSTM layer of width 32, batch size 256, an AdamW learning rate of 0.001, fixed seed 42 plus the fold index, and up to five supervised epochs with two-epoch early-stopping patience. Model inputs are standardized from the fold's training histories and clipped at eight training standard deviations. The masked variant samples at most 12,000 eligible pre-2021 histories per fold and pretrains for two epochs. It hides two random five-session blocks across all channels and reconstructs returns, gaps, intraday returns, and ranges at masked positions using smooth L1 loss. The supervised stage is the same for both LSTMs. This is a capped pilot, with one seed and one architecture.

Use the same original RSI fills and sizes in the portfolio replay. Vetoed trades leave idle cash and unscored trades stay at original size. The second comparison matches the ATR veto count within each test sector by ranking the model scores. This is a retrospective exposure diagnostic, separate from the validation-cutoff comparison.

Install PyTorch 2.8 and DuckDB 1.4.5 alongside the existing project requirements before reproducing this run.

```sh
work/.venv/bin/python outputs/train_sequence_veto.py --data outputs/results/sequence_research_data --output outputs/results/sequence_veto_experiment
work/.venv/bin/python outputs/replay_sequence_veto.py --source work/pit --original outputs/results/point_in_time_rsi_veto --experiment outputs/results/sequence_veto_experiment
```
