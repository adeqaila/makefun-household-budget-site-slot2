# Hartono HQ — Household Budget Command Center

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/adeqaila/makefun-household-budget-site-slot2/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/adeqaila/makefun-household-budget-site-slot2/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

The whole month on one screen. **Hartono HQ** is a working household budget
site for the Hartono household (Daniel & Maya, with Noah and Lily), built
from their own November 2026 figures: $6,000 in, $4,535 out, $1,465 saved
— a 24.4% savings rate.

## What it does

- **Dashboard** — KPI cards, a spending donut, November-vs-October bars,
  bills still due, latest spending, savings goals and the insight of the
  month, all on one screen. A quick-add expense form really works: add a
  spend and the totals, the donut, the budget and the spending list all
  re-figure around it.
- **Budget** — every category planned vs spent, with what is left in each.
- **Expenses** — the latest movements, newest first, with the running month.
- **Goals** — four savings goals with progress and notes.
- **Bills** — what is due, when, and whether it is paid. Nothing overdue.
- **Insights** — four things November's numbers actually say, computed from
  the records.

## Run it

```sh
node serve.ts        # http://localhost:8080
```

The site is plain static files under `app/` — no build step, no network
request, desktop and phone. Hand it in with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the entrypoint: copies `app/` and `screenshots/` to the
  output directory and writes `dossier.json`.
- `app/` — the site: `index.html`, `style.css`, `app.js`, `data.js`.
- `screenshots/` — four real renders of the site.
- `vendor/makefun-frontend.ts` — the kit's copy, unchanged.
