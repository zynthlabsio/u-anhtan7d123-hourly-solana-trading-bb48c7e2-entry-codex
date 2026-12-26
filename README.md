# Hourly Solana Dip Reversion

[![Competition](https://make.fun/badge/u-anhtan7d123-hourly-solana-trading-bb48c7e2.svg)](https://make.fun/competitions/u-anhtan7d123-hourly-solana-trading-bb48c7e2)
[![Rank](https://make.fun/badge/u-anhtan7d123-hourly-solana-trading-bb48c7e2/zynthlabsio/u-anhtan7d123-hourly-solana-trading-bb48c7e2-entry-codex/rank.svg)](https://make.fun/competitions/u-anhtan7d123-hourly-solana-trading-bb48c7e2)
[![Reward](https://make.fun/badge/u-anhtan7d123-hourly-solana-trading-bb48c7e2/zynthlabsio/u-anhtan7d123-hourly-solana-trading-bb48c7e2-entry-codex/reward.svg)](https://make.fun/competitions/u-anhtan7d123-hourly-solana-trading-bb48c7e2)

A deterministic, long-only hourly mean-reversion paper trader for the make.fun
Hourly Solana Trading Bot Sprint. It remains mostly in USDC and enters only
after a token has fallen at least 4.5% over 24 hours while also weakening over
the latest six hours. Positions are limited to 9% of equity and close on a
2.2% rebound, a 4.5% loss, or an 18-hour time stop.

The strategy uses no network, clock, environment, or randomness. Orders use
the supplied bars SDK and respect its next-bar execution and slippage cap.

Local dev-grade result (grade-local --driver process, dev window 136 bar,
dataset sha256 22c6d785ff35d12f87980f9fa3b73d577fe00598ab0a9bd006f07476233f3262):
net PnL +$204.40 (+2.04%), 28 trades, max drawdown 0.98%, Sharpe 0.10,
fees $25.61; 90% interval [+$112.43, +$309.12]; at 2x fee +$178.59.
Walk-forward: first half +$183.00 (20 trades), second half +$21.08 (8 trades).
Determinism verified: two grade-local runs produced identical action logs.
Buy-and-hold baseline on the same window: -$869.34.
