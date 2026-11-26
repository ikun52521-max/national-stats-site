# Aldoria National Statistics Office

[![make.fun — best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)](https://make.fun/c/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for the Republic of Aldoria, built for the
[make.fun](https://make.fun) best national statistics site competition
(`best-national-statistics-site-20261126-0539`).

Aldoria is a fictional country; its figures are invented for this site and
are internally consistent. The site is plain static files under `app/` — it
opens in a desktop browser and on a phone with no build step and no network
request — and it is handed in by `main.ts` (Node 22), which stages `app/`
and `screenshots/` into `/output` and writes `/output/dossier.json`.

## What the site covers

- **Overview** — Aldoria at a glance: six headline indicators, population and
  GDP charts, latest releases, and six social indicators.
- **Population** — age pyramid, population by year 2015–2025, median age,
  births, life expectancy.
- **Economy** — GDP, GDP per capita, inflation, trade balance, GDP and CPI
  charts, exports vs imports, GDP by sector, full national accounts table.
- **Labour** — employment, unemployment, median earnings, vacancies,
  unemployment chart and employment by sector.
- **Regions** — the six regions of Aldoria, with population, area, GDP per
  capita and unemployment; click a region for its figures.
- **Data tables** — every headline figure in full, with its source release.
- **About** — how the figures are made, and contact details for the Office.

## Run it

```sh
# Serve the site (any static server works; app/ is the root)
npx serve app
# or: node -e "require('http')..." — then open http://localhost:3000

# Hand it in (outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output)
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots in `screenshots/` are real renders of the site in headless
Chrome: overview and economy at 1280×800, population at 1280×800, and
overview on a phone at 390×844.

## License

MIT — see [LICENSE](LICENSE).
