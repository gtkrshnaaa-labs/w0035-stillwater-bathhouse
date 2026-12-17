# Stillwater Bathhouse

Built and maintained by [gtkrshnaaa](https://github.com/gtkrshnaaa).

Design stock bathhouse site with three heat rituals, a session planner with live totals, a first-visit guide with FAQ accordion, and a journal.

The product requirements live in [docs/prd.md](docs/prd.md). The site renders directly from `file://` with no build step and ships with an unprivileged nginx container and Playwright coverage.

## Design Direction

Steam-soft dark pine and warm paper with arched imagery, copper accents, Fraunces serif display, and Manrope body text. A quiet, spacious bathhouse edit: dark pine hero with arched renders, copper rule lines, pill buttons, serif headlines with italic accents, and alternating warm paper and deep green sections. All visual styling lives in a single bespoke `src/styles/site.css`.

## Features

- Session planner with ritual radio cards, date and time slot selection, guest stepper, extras, live total, validation, and localStorage persistence.
- URL preset support so ritual links can open the planner with a ritual already selected.
- Visit guide with custom FAQ accordion, etiquette cards, first-visit timeline, and hours table.
- Three editorial journal articles linked to rituals.
- Heat guide table and three ritual detail blocks.
- Six Three.js bathhouse still-life renders used across hero, rituals, planner, and journal.

- Bespoke Three.js scene renders captured through headless Chromium and optimized to 720px PNGs.
- Accessibility: skip link, keyboard focus states, live status regions, and automated axe checks.

## Pages

| Route | Purpose |
| --- | --- |
| `index.html` | Home with pine hero, heat sequence, room story, rituals, journal teaser, and CTA |
| `pages/rituals.html` | Three ritual blocks, heat guide table, and booking links |
| `pages/book.html` | Session planner with live summary and saved confirmation |
| `pages/visit.html` | Hours, getting here, first-visit timeline, etiquette, and FAQ accordion |
| `pages/journal.html` | Journal index with three notes |
| `pages/journal/<slug>.html` | Three journal articles with related ritual link |

## Local Preview

Open `index.html` directly in a browser, or serve over HTTP:

```bash
python3 -m http.server 4344 --bind 127.0.0.1
```

## Container Deployment

```bash
./scripts/sh/deploy.sh
```

Published on `http://127.0.0.1:4344` by default. Override with `HOST_PORT=4444 ./scripts/sh/deploy.sh`. Other commands: `./scripts/sh/redeploy.sh` and `./scripts/sh/teardown.sh`.

## Automated Tests

```bash
npm ci --ignore-scripts --no-audit --no-fund
npx playwright install chromium
npx playwright test --config tests/playwright.config.js
```

## Three.js Visual Renders

```bash
npm run render:visuals
```

The renderer is at `scripts/tools/render-visuals.js` with scene builders in `scripts/tools/renderer.js`. Visual metadata lives in `src/data/visuals.data.js`.

## Architecture

```text
w0035-stillwater-bathhouse/
├── index.html
├── pages/
├── assets/images/visuals/
├── src/
│   ├── styles/site.css
│   ├── data/visuals.data.js
│   └── main.js
├── scripts/sh/, scripts/tools/
├── docker/
├── tests/
├── docs/prd.md
├── tasks/
├── package.json, package-lock.json
├── LICENSE
└── README.md
```
