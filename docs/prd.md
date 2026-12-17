# Product Requirements Document: Stillwater Bathhouse

- Repository: `w0035-stillwater-bathhouse`
- Sector: Bathhouse and wellness
- Concept: Neighbourhood bathhouse with guided heat rituals, a session planner, visit guide, and journal
- Owner: gtkrshnaaa
- Status: Implemented (v1)
- Design direction: Quiet-luxury bathhouse with deep pine, limestone paper, muted copper, Fraunces serif, and Manrope body text

## 1. Product Summary
Stillwater Bathhouse is a design stock bathhouse site. It presents three guided heat rituals, a four-part session planner with live totals and saved confirmation, a first-visit guide with an FAQ accordion, and an editorial journal.

## 2. Goals
- Explain the heat sequence and three guided rituals with honest durations, temperatures, and prices.
- Let guests plan a session by ritual, date, time, party size, and extras with a live total and saved confirmation.
- Prepare first-time visitors with etiquette, what to bring, opening hours, and an accessible FAQ accordion.
- Create a calm, tactile identity built on arched imagery, serif type, and steam-soft colour.

## 3. Non-Goals
- No user accounts, payment processing, or backend service in v1.
- No third-party booking, CRM, or analytics integrations.

## 4. Target Audience
Local professionals, couples, and visitors looking for a restorative, screen-free evening or weekend ritual in the city.

## 5. Brand and Visual Direction
A calm, photography-first bathhouse system with rectangular image frames, hairline cards, soft ambient shadows, understated 6px controls, and refined serif typography. Clean editorial spacing replaces the arched gradients, pill clutter, and offset blocks. This repository ships a bespoke `src/styles/site.css` with no shared template stylesheet.

## 6. Routes and Information Architecture
| Route | Purpose |
| --- | --- |
| `index.html` | Home with pine hero, heat sequence, room story, rituals, journal teaser, and CTA |
| `pages/rituals.html` | Three ritual blocks, heat guide table, and booking links |
| `pages/book.html` | Session planner with live summary and saved confirmation |
| `pages/visit.html` | Hours, getting here, first-visit timeline, etiquette, and FAQ accordion |
| `pages/journal.html` | Journal index with three notes |
| `pages/journal/<slug>.html` | Three journal articles with related ritual link |

## 7. Key Interactions
- Session planner with ritual radio cards, date and time slot selection, guest stepper, extras, live total, validation, and localStorage persistence.
- URL preset support so ritual links can open the planner with a ritual already selected.
- Visit guide with custom FAQ accordion, etiquette cards, first-visit timeline, and hours table.
- Three editorial journal articles linked to rituals.
- Heat guide table and three ritual detail blocks.
- Six Three.js bathhouse still-life renders used across hero, rituals, planner, and journal.

## 8. Technical Constraints
- Static HTML, bespoke CSS, and classic deferred JavaScript.
- Works from `file://` and from an unprivileged nginx container with dynamic 50% host resource caps.
- Pinned dependencies: `@axe-core/playwright` 4.14.1, `@playwright/test` 1.65.2, `three` 0.187.0.
- Local state is stored in localStorage with a site-specific key prefix.

## 9. Accessibility and Performance
- Semantic landmarks, skip link, visible focus rings, keyboard-operable controls, live status regions, and zero automated axe violations.
- Bespoke Three.js scene renders are screenshotted through headless Chromium and optimized to 720px PNG assets.

## 10. Implementation Status
All routes, interaction models, Three.js visuals, automated tests, and sealed verification evidence are implemented in v1. Verification package: `tests/verifications/tasks/task-002-stillwater-bathhouse/VERIFICATION.md`.
