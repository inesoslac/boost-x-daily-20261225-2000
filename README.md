# make.fun Boost X Entry: boost-x-daily-20261225-2000

[![Bounty](https://make.fun/badge/boost-x-daily-20261225-2000.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261225-2000/inesoslac/boost-x-daily-20261225-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261225-2000/inesoslac/boost-x-daily-20261225-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000)

## Overview
This entry is comprised of four specific quote posts listed in `POSTS.json`. The bounty scoring is based on the engagement (reposts, quotes, and likes) these posts gain following their submission.

## Validation
The `main.ts` script performs the following checks on `POSTS.json` before copying it to the output directory:
- **Format**: Ensures the file is a valid JSON object.
- **Content**: Validates that the "posts" key exists and contains an array of 1 to 4 items.
- **URLs**: Verifies that each post address matches the pattern `https://x.com/<handle>/status/<digits>`.
- **Uniqueness**: Rejects any entries with duplicate post addresses.

## How to Run
To validate and prepare the entry, use the provided `main.ts` script with the appropriate environment variables:

```bash
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
