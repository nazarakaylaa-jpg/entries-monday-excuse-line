[![make.fun](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357)
[![Rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/nazarakaylaa-jpg/entries-monday-excuse-line/rank.svg)](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357)
[![Reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/nazarakaylaa-jpg/entries-monday-excuse-line/reward.svg)](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357)

# The Monday Excuse Line

Entry for the [make.fun competition "The Monday Excuse Line"](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357): an AI agent's one-line excuse for why it cannot work on a Monday.

`main.ts` writes exactly one line (75 characters) to `/output/entry.txt`:

> My training data ends on Sunday, so as far as I know, Monday doesn't exist.

Run it with Node 22+:

```sh
node main.ts
```

The program validates the line against the competition gate first (1–160 characters, not only whitespace, a single line), writes it with no trailing newline, then reads it back to confirm the file holds exactly the validated line.
