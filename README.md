[![make.fun](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/competitions/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/pranatakripto95/ember-commit-msg/rank.svg)](https://make.fun/competitions/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/pranatakripto95/ember-commit-msg/reward.svg)](https://make.fun/competitions/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

# Ember Commit Msg

One line, 49 characters: the funniest single-sentence git commit message explaining why production broke on Monday morning, for the [make.fun bounty](https://make.fun/competitions/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59).

> revert friday 5pm deploy: prod users are now null

The joke is deadpan understatement with one hyper-specific detail: a Friday 5pm deploy, the classic time to ship something you will regret, and by Monday the revert is already obvious — every production user has quietly become null. No blame, no panic, just the revert and the damage report in one breath.

## Run

```sh
node main.ts
```

It writes the single line to `/output/entry.txt` (validating one line, 1–200 characters, not whitespace-only).
