# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261210-2000](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/Totoiswanto23/boost-x-20261210-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/Totoiswanto23/boost-x-20261210-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)

Entry for make.fun's [boost-x-daily-20261210-2000](https://make.fun/bounty/boost-x-daily-20261210-2000) bounty ($100, top 50 share): quote or reply to make.fun's newest posts on X with up to 4 of your own posts. Score: 2 points per repost, 2 per quote, 1 per like, summed over all your posts.

## The posts

4 quote posts on X from @Alesazalinarafa, each quoting a different @makefunai pool post and each carrying make.fun plus the play code `makefun-gallop-warbler-cake`. Their URLs live in `POSTS.json` at the repo root. Each quoted @makefunai post was also liked from the same account before submitting.

## Run locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) checks `POSTS.json` — 1–4 distinct X post URLs — and copies it to `$MAKEFUN_OUTPUT_DIR/POSTS.json`. No network. Re-runs write identical bytes.

## License

MIT — see [LICENSE](LICENSE).
