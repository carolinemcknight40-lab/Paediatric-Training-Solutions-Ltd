# Phase 1 validation

Completed locally on 18 November 2026 using Node.js 24, Next.js 16.4.6 and installed Google Chrome controlled by Playwright. Nothing was deployed or connected to the production site.

## Build and code

- `npm run lint`: passed, zero warnings/errors after correcting the initial radio ARIA and PostCSS export warnings.
- `npm run typecheck`: passed.
- `npm run build`: passed. Ten static outputs generated, including the not-found output and four generated course previews.
- Production browser smoke check: passed. Homepage, Medication Management, training catalogue and founder routes returned HTTP 200, with one h1 and no desktop overflow; mobile menu opened without runtime errors.
- The first restricted build failed because the sandbox prevented Turbopack's local worker connection. The final build ran successfully in the ordinary execution environment. This was an environment restriction, not a remaining build failure.

## Browser and visual review

`scripts/qa.mjs` completed successfully; results are in `qa/browser-results.json`.

| Check | Result |
| --- | --- |
| Homepage at 1440, 1024, 768, 390 and 375px | HTTP 200; no horizontal overflow; all images loaded |
| Desktop and mobile homepage screenshots | Captured and visually inspected |
| Medication Management screenshots at 1440 and 375px | Captured |
| Founder, catalogue, medication and four course previews at desktop/mobile widths | HTTP 200; no overflow; one h1 |
| Mobile navigation | Opens; Escape closes and restores toggle focus; selecting a link closes the menu |
| Course contents | Working in-page navigation |
| Form required-field validation | Five errors for empty required groups; focus moves to the first invalid input |
| Form email validation | Invalid format rejected with a specific inline message |
| Valid demonstration submission | Clear demo result; no submission request; values cleared |
| Browser persistence | No localStorage or sessionStorage entries |
| JavaScript unavailable | Submit button stays disabled; Enter does not submit or navigate |
| Browser errors | None observed during the completed interaction and production smoke checks |
| Unknown route | Custom HTTP 404 page |

Visual review led to larger reading sizes, full containment of the original course illustrations, and improved index-number contrast. Desktop, mobile hero, mobile course cards, contact form and complete desktop composition were inspected as rendered images. The remaining original image styles reflect the established source site; no generated replacement imagery was used.

## Accessibility

`scripts/accessibility.mjs` ran axe with WCAG 2 A/AA, WCAG 2.1 AA and WCAG 2.2 AA tags at 1440 and 375px on the homepage, catalogue, founder page, Medication Management and a representative preview. Final results: **zero automated violations across ten page/viewport scans**. Raw results are in `qa/accessibility-results.json`.

An initial scan found low contrast on three decorative expertise index numbers; these were darkened and the scan passed. Axe retains incomplete/manual-review contrast checks, including image-dependent content. Keyboard menu/Escape, first-error focus, semantic headings and labelled controls were tested. Reduced-motion rendering was used for screenshots, and CSS/Motion explicitly respect the preference. There was no real-device or screen-reader audit; these remain pre-launch work. Automated success is not a claim of complete WCAG conformance.

## Source accuracy

Programmatic comparisons confirmed that the hero paragraph, training introduction, three selected complete testimonials, founder biography, values and Medication Management clinical text match the downloaded visible source text. All course titles are preserved. Source caveats and editorial labels are recorded in `content-inventory.md`; image provenance appears in `asset-manifest.json`.

The actual `/contact` page was accessible; the brief's `/contact-us` returned 404. The revised live medication page took precedence over the search-index archive. No independent qualification, accreditation or image-authenticity certification was performed.

## Dependency audit

Production dependencies: zero advisories in `npm audit --omit=dev`. The full audit lists fourteen high-severity development-tooling entries arising from a transitive picomatch ReDoS advisory and its dependants. The latest registry version inspected was still affected; no patched version was available. Reports are included in `dependency-audit.json` and `production-dependency-audit.json`. Review tooling updates before the next phase. The prototype takes no user-supplied glob expressions and exposes no backend endpoint.

## Screenshots

- `qa/screenshots/home-1440.png`: complete desktop homepage.
- `qa/screenshots/home-1440-viewport.png`: desktop first viewport.
- `qa/screenshots/home-1024.png`: laptop.
- `qa/screenshots/home-768.png`: tablet.
- `qa/screenshots/home-390.png` and `home-375.png`: complete mobile homepages.
- `qa/screenshots/home-390-viewport.png`: mobile first viewport.
- `qa/screenshots/medication-1440.png` and `medication-375.png`: complete representative course page.

Screenshots reflect the final visual design. The subsequent no-JavaScript submit safeguard does not alter the hydrated visual presentation. Development and production servers were stopped after checks; use the README commands to run the review locally.
