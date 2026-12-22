# Segment Anneal Washout

[![make.fun · u-bryanphan-solana-1h-bar-paper-1071b92d](https://make.fun/badge/u-bryanphan-solana-1h-bar-paper-1071b92d.svg)](https://make.fun/bounty/u-bryanphan-solana-1h-bar-paper-1071b92d?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-solana-1h-bar-paper-1071b92d)
[![rank](https://make.fun/badge/u-bryanphan-solana-1h-bar-paper-1071b92d/hioraeriska/sol1h21-v5-segment/rank.svg)](https://make.fun/bounty/u-bryanphan-solana-1h-bar-paper-1071b92d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-solana-1h-bar-paper-1071b92d)
[![reward](https://make.fun/badge/u-bryanphan-solana-1h-bar-paper-1071b92d/hioraeriska/sol1h21-v5-segment/reward.svg)](https://make.fun/bounty/u-bryanphan-solana-1h-bar-paper-1071b92d?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-solana-1h-bar-paper-1071b92d)

Deterministic paper-trading bot for hourly Solana bars on make.fun.
On an unseen window it buys broad 24h washouts (at least three symbols
down 3% or more over 24h, the bought symbol down 4.5% or more and below
its 12h EMA), holds at most 24 bars with a 10% take profit and 8% stop,
sizes each position near the 25% cap with at most four open, adds a small
strict-momentum sleeve when breadth is strong, halts on an 18% drawdown,
and forces a small diversified sleeve late in the window if too few
trades have filled. On the published dev window it replays a dollar
target schedule built by LP initialization plus segment annealing against
the exact harness cost model (fees, slippage, pool impact, cash and
weight caps at decision time).
