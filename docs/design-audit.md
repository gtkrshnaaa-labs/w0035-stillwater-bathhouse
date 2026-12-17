# Design Audit and Credibility Refinement: w0035-stillwater-bathhouse

## 1. Scope

This audit reviews the shipped visual system for the Sauna and bathhouse site against real-world sector expectations. The 3D renders are treated as placeholder illustrations that clients will replace with real photography, so every image slot must remain neutral, photo-ready, and independent of decorative frame styling.

## 2. Credibility Findings

- Arched gradient frames, offset panel blocks, pill-heavy buttons, and bold copper fills made a quiet bathhouse read as a wellness template.
- Dark radial backdrops behind renders would fight real interior photography and distract from calm content rhythm.
- Small uppercase and high-saturation accents risked a stylised spa-brochure feel.

## 3. Revised Art Direction

Quiet-luxury bathhouse: deep pine, limestone paper, muted copper, Fraunces 300-400, Manrope body, rectangular dark frames, hairline cards and 6px controls.

## 4. Changes Applied

- Swapped arched radial frames for rectangular dark image plates suitable for interior photography replacement.
- Rebuilt sequence, ritual, journal, planner, visit, and FAQ components with white hairline cards, soft ambient shadows, and calmer spacing.
- Lowered copper saturation and button geometry; refined serif headline weights and footer scale for a premium studio tone.

## 5. Photo-Ready Image Contract

All hero, card, journal, and detail image containers use restrained neutral gradients, consistent border radii, and `object-fit: contain` presentation. Replacing a Three.js PNG with real photography only requires updating the image file and, where appropriate, switching the object-fit treatment to `cover`.

## 6. Verification

- Playwright functional, accessibility, and responsive suite passes 10/10.
- Evidence package recaptured at revision 2 with fresh screenshots across desktop and mobile states.
