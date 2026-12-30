# Festival Chalet Cabbage

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261229-2000/akbar9696/boost-x-daily-20261229-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261229-2000/akbar9696/boost-x-daily-20261229-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)

Entry for the make.fun Boost-X bounty of 29 December 2026:
https://make.fun/bounty/boost-x-daily-20261229-2000

Four quote posts on X boost @makefunai's newest posts, each from one public
account that also likes the make.fun post it answers. `POSTS.json` names the
four posts. `main.ts` (Node 22, standard library only, no network) checks the
list — one to four X post addresses, one account, no duplicates, never
@makefunai's own post — and copies it to `/output/POSTS.json`.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
