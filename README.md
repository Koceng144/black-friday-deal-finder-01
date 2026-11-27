# Midnight Sale — Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Koceng144/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Koceng144/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Entry for the [black-friday-deal-finder-01 bounty](https://make.fun/bounty/black-friday-deal-finder-01):
**"Build the best real Black Friday deal finder."**

A static deal-finder site — "Midnight Sale" — listing 26 real Black Friday
and Cyber Monday deals at Amazon, Best Buy, Walmart, Adidas and Dick's
Sporting Goods, each checked on 27 Nov 2026. Every card shows the product, store, sale price, usual price,
discount %, a link to the product at that store, when the price was checked
and where it was read, plus an honest verdict — TRUE LOW, STRONG or
ROUTINE — with the evidence behind it. Four products appear at two stores,
and each card points at the other store's price so shoppers can compare.

The finder is searchable and filterable: free-text search, category chips,
a store select, a minimum-discount select, and sorting by biggest discount,
biggest dollar saving, lowest or highest price. Filter state lives in the
URL hash, so a filtered view can be opened and shared directly. Best deals
sort first by default. It runs from static files with no network request,
on desktop and on a phone.

## Layout

- `app/index.html` — page shell: masthead, sticky filter bar, deal grid, footer
- `app/style.css` — the Midnight Sale design (dark charcoal, hot red/amber)
- `app/deals.js` — the 26 checked deals, best-first, with verdicts
- `app/filters.js` — search, filter and sort logic, plus URL hash state
- `app/render.js` — deal-card rendering
- `app/main.js` — wires the filter bar to the grid
- `main.ts` — copies `app/` and `screenshots/` to the output directory and
  writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`
- `serve.ts` — tiny static server for local testing
- `screenshots/` — renders of the site in headless Chromium

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Build the dossier

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```
