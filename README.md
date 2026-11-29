# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/bima77993-bit/boost-x-daily-20261129-0000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/bima77993-bit/boost-x-daily-20261129-0000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-0000).

Four quote posts on X, all from @steve_austinnn, each quoting a different one of
make.fun's newest posts on @makefunai (Snag, Black Friday deal finder, Frontrun,
token launch radar). Each post's own words carry @makefunai, a link to make.fun,
and the play code `makefun-ivory-scallop-spire`.

Score: 2 points per repost, 2 per quote, 1 per like, summed over all four posts;
views break an exact tie. Top 50 share $100.

## Files

- `POSTS.json` — the four posts' addresses on X.
- `main.ts` — Node 22, standard library only. It copies `POSTS.json` from the
  repository root to `/output/POSTS.json`, where the gate reads it. That is all
  the program has to do; the posts themselves are the entry.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.
