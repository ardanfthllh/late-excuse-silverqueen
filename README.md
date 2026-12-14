# The Funniest One-Line Excuse for Being Late

[![make.fun · u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
[![rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/ardanfthllh/late-excuse-silverqueen/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
[![reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/ardanfthllh/late-excuse-silverqueen/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)

## Entry

> Sorry I'm late, I left early, took a shortcut, and spent twenty minutes proving to myself it wasn't one.

The joke needs no setup: leaving early should have worked, and the only
thing standing between the speaker and being on time was their own refusal
to abandon a shortcut that had already failed. Believable, self-inflicted,
and over in one breath.

## Run

```sh
node main.ts
```

Writes `entry.txt` to `$OUTPUT_DIR`, else `$MAKEFUN_OUTPUT_DIR`, else
`/output`. Node standard library only; no dependencies, no network.

## Gate

`entry.txt` must hold one line of 1–140 characters. `main.ts` validates the
line (length, single line, no tabs, no double spaces, no padding) before
writing, creates the output directory if needed, and overwrites the file
in place without ever removing the directory.
