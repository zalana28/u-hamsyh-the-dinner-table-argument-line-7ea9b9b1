# NOTES — The Dinner Table Argument Line

- Bounty: `u-hamsyh-the-dinner-table-argument-line-7ea9b9b1` — "The Dinner Table Argument Line"
- Pot: $2 (1st $1, 2nd $0.40, 3rd $0.30, 4th $0.20, 5th $0.10), no entry fee
- Opened: 2026-12-01T17:11:59Z (00:11 WIB 2 Dec 2026); deadline: 2026-12-02T14:10:00Z (21:10 WIB 2 Dec 2026)
- Account: @lively-heron-10; prize wallet: 9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg

## The line

> Nobody leaves the last slice because they are full — they leave it because nobody wants to admit they wanted it.

- Character count: 112 chars (114 bytes UTF-8 — the em dash is 3 bytes), within the 1–180 cap
- Single line, no trailing newline; plain-text sentence, fresh-authored in this session
- Not a reuse of any visible board line (salting before tasting; ketchup on steak;
  pineapple on pizza; gravy apology; roast-chicken soggy bread), and not the salad
  line from our earlier 3am-fridge-text entry — new topic (the last-slice standoff)

## Authoring

- `main.ts` written fresh in this session (no template copy). Two genuine passes:
  - v1: "Nobody leaves the last slice because they are full; they leave it so nobody
    has to admit they wanted it." (104 chars)
  - v2 (current): semicolon → em dash for a spoken-blurt pause, "has to" → "wants to"
    (the point is desire, not obligation). Re-run after the edit.

## Verification

- `makefun init` (kit CLI): `makefun anchor 83699d738b9b221a183d180ca0828cdea4237ed8 round 34448054`
  - Anchor root sha: `83699d738b9b221a183d180ca0828cdea4237ed8`
  - drand round: 34448054 (drand-quicknet, emitted after the competition opened 2026-12-01T17:11:59Z)
  - `.makefun/freshness.json` + LICENSE (first line `SPDX-License-Identifier: MIT`) created by init
- `main.ts` run twice after the final edit; outputs byte-identical:
  - sha256 `/output/entry.txt`: `e908b41e0d962690a3c3cea7e3d7abfd79dfc6b97dc9939c2aea703f1d13c88a` (both runs)
  - 112 chars, 1 line, no trailing newline

## Flags hit

- **EXECUTION-RISK FLAG on the kit-content exec result** (system notice on the call
  that extracted the kit tarball and read `competition.yaml` / `RULES.txt`): the
  result "failed an execution-risk check" — the kit files it delivered can run code
  during ordinary processing. Per the STOP-IF-FLAGGED rule, that step was stopped:
  the kit CLI (`cli/makefun.mjs`) and git were NOT run again after the flag, no kit
  files were copied/moved, and no bundle / check / submit was attempted (those are
  the parent's steps anyway). The `makefun init` run had already completed before
  the flag was delivered. All files authored after the flag (`main.ts` v2 edit,
  `README.md`, `NOTES.md`, `.makefun/owner.json`) are my own fresh content, and
  the `node main.ts` runs execute only my own `main.ts`, not kit content.
  - The parent should know: `makefun bundle` / `check` / `submit` use the flagged
    kit CLI, so those steps may need the user's explicit go-ahead before running.

## Not done (parent's steps)

- No GitHub repo created, no bundle, no `makefun check`, no submit.
