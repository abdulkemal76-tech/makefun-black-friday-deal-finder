# Deal or No Deal — Black Friday Truth Check

[![Black Friday deal finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/abdulkemal76-tech/makefun-black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/abdulkemal76-tech/makefun-black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A static deal finder for Black Friday and Cyber Monday 2026 — built for the
[make.fun bounty "Build the best real Black Friday deal finder"](https://make.fun/bounty/black-friday-deal-finder-01).

Every deal on the site was read from a real store page or a deals source that
names the store, and checked again on 27 Nov 2026. Each deal carries a
verdict badge computed from its own numbers:

- **REAL DEAL** — 30% or more off list, or 15–29% off while still saving $100
  or more in real money.
- **TUNGGU DULU** — a small cut; the price may drop further on Cyber Monday.
- **HARGA NAIK DULU** — the "usual price" is a list price the item rarely
  sells at, so the headline discount overstates the saving.

The **Price-Trick Radar** calls out the deals whose "was" price was raised
just before the sale. Deals sort by real money saved by default, and the
finder searches and filters by category, store, minimum discount and verdict.

## The site

- 40 deals across 5 stores (Amazon, Walmart, Best Buy, Target, B&H) and 11
  categories, $7,331.40 total savings if you bought them all.
- `app/` is plain static files — no build step, no network request, no
  external library. Open `app/index.html` in a browser, on desktop or phone.
- `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
  to the output directory and writes `dossier.json` with the vendored
  make.fun library.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Then serve `app/` with any static server, for example:

```sh
cd app && python3 -m http.server 8080
```

## License

MIT — see [LICENSE](LICENSE).
