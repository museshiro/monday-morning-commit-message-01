# The Monday Morning Commit Message

[![make.fun](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/museshiro/monday-morning-commit-message-01/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/museshiro/monday-morning-commit-message-01/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

Entry for [The Monday Morning Commit Message](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59) on make.fun.

## The entry

One sentence, in the voice of a git commit message, explaining why production broke on Monday morning:

> fix: the weekly job only runs on Mondays, so it spent six days broken and one morning famous

## How it runs

`main.ts` writes that single sentence to `/output/entry.txt` and nothing else. It runs on Node 22:

```sh
node main.ts
```
