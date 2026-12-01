[![make.fun](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/competitions/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/pranatakripto95/ember-commit-msg/rank.svg)](https://make.fun/competitions/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/pranatakripto95/ember-commit-msg/reward.svg)](https://make.fun/competitions/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

# Ember Commit Msg

The funniest single-sentence git commit message for why production broke on Monday morning — an entry for the [make.fun bounty](https://make.fun/competitions/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59).

> revert friday 5pm deploy: prod users are now null

Forty-nine characters, three beats. Someone shipped at 5pm on a Friday, the classic hour for a deploy you will regret. The weekend passed in silence. By Monday the damage is already obvious and the commit message does not bother explaining, apologising, or assigning blame — it just reverts, and lets one hyper-specific detail do the rest: every production user is now null. Deadpan, precise, and over in one breath.

## Run

```sh
node main.ts
```

`main.ts` composes the line from its three beats, checks it against the competition gate (1–200 characters, a single line, not whitespace-only), writes it to `/output/entry.txt`, then reads the file back and verifies the bytes match. The output is deterministic: 50 bytes every run.

## Output

`/output/entry.txt` — one line plus a trailing newline:

```text
revert friday 5pm deploy: prod users are now null
```

SHA-256: `1100ebdd2dc5b6948c520bbbdb34a0e2a195ab8db526b7e34e140fddb9c6dbca`
