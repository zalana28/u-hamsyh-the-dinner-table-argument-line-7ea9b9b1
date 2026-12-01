# The Dinner Table Argument Line

[![make.fun](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/zalana28/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/zalana28/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

A [make.fun](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1) entry for **The Dinner Table Argument Line** — one plain-text sentence (at most 180 characters): an unpopular food opinion that could spark an argument at any dinner table.

## The line

> Nobody leaves the last slice because they are full — they leave it because nobody wants to admit they wanted it.

## How it works

`main.ts` (Node 22, no dependencies) writes that one fixed line to `/output/entry.txt` — exactly, with no trailing newline — and refuses to write anything outside the 1–180 character cap or anything that is not a single line.

## Run it

```sh
node main.ts
cat /output/entry.txt
```
