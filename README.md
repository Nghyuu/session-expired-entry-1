# Your Session Has Expired: The One-Line Version That Hurts

[![Bounty](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![Rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/Nghyuu/session-expired-entry-1/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![Reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/Nghyuu/session-expired-entry-1/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

An entry for the make.fun bounty "Your Session Has Expired: The One-Line
Version That Hurts". The program writes exactly one line to
`/output/entry.txt`: the expired-session notice, rewritten so the punchline
lands last — the session didn't just end, the unsaved work moved out and
left no forwarding address.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`main.ts` needs Node 22 and writes only to `$MAKEFUN_OUTPUT_DIR`, which it
requires to be set. The output file holds a single line with no trailing
newline.

## License

MIT — see [LICENSE](LICENSE).
