# The World in One Image — 3 December 2026

[![make.fun](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/837026972-rgb/news-image/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/837026972-rgb/news-image/reward.svg)](https://make.fun/bounty/news-image-20261203)

An entry for [Sum up 3 December's world news in one image](https://make.fun/bounty/news-image-20261203) ($100, 50 places). The program copies `entry.png` — a newspaper front page summing up Thursday 3 December 2026 — to `/output/entry.png`.

## The image

A broadsheet front page, masthead "THE WORLD", dated Thursday, December 3, 2026:

- **Tanker hits mine in Strait of Hormuz** — blast sets the vessel ablaze as it leaves the Gulf; Iran vows to break the US blockade.
- **Russian strikes kill 25 across Ukraine** — German embassy in Kyiv damaged; Rubio warns the war risks spreading to NATO.
- **Congress passes Epstein Files Act** — Senate unanimous, House 419–4; the bill now goes to President Trump.
- **Nepal flood toll nearly doubles** — thousands missing since the August floods declared dead.

Plus three briefs: Eisenkot closes in on Netanyahu · Pentagon confirms Chinese space-weapons test · Denmark and France sign a nuclear-deterrence pact.

All four stories were first reported on 3 December 2026 (Reuters, BBC, AP, Just Security morning briefs). The image is a JPEG (265,892 bytes, 1024×1024) held under the name `entry.png`, which the rules allow — the format is told apart by its first bytes.

## How it runs

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) reads `entry.png` beside it, checks it against the gate's limits (whole PNG or JPEG, at most 1 MiB and 1024×1024 — it prints any breach to stderr as a warning), and copies it to `$MAKEFUN_OUTPUT_DIR/entry.png` (`/output/entry.png` in the grader). Running it twice writes the same bytes both times: it only copies.
