# Paediatric Training Solutions — Phase 1

A local, standalone Next.js prototype for private review. It preserves the original logo, purple palette, website imagery and verified source content. It has no connection to the production website, Wix account, booking system, analytics or CRM.

## Run locally

Requires Node.js 20.9 or later and npm. Developed and checked with Node.js 24 on Windows.

```powershell
cd D:\paediatric
npm ci
npm run dev
```

Open http://127.0.0.1:3000. Stop the server with Ctrl+C.

```powershell
npm run lint
npm run typecheck
npm run build
npm start
```

The dev and production servers use the same port; stop one before starting the other. If a restricted execution environment prevents Turbopack's local worker processes from starting, run the commands in an ordinary local terminal. No remote font service or runtime image host is required.

## Pages and interactions

- `/`: complete homepage, all eleven requested areas, including navigation and footer.
- `/about-us`: founder biography using the source-provided image and original biography.
- `/training`: all five featured courses plus the remaining sixteen verified catalogue subjects.
- `/medication-management`: complete course detail, learning outcomes, topics, participants, practical learning and conditional assessment/authorisation information.
- `/training/anaphylaxis`, `/training/epilepsy-awareness`, `/training/enteral-feeding`, `/training/asthma-awareness`: explicitly labelled course previews. No invented clinical descriptions.
- Consultancy and contact navigation lead to working homepage sections. Other catalogue subjects lead to the enquiry section with clear enquiry labels.

### Website enquiries

The homepage and Contact page share one form. Booking and consultancy links use the same Contact page. POST /api/enquiry sends via Resend with the validated visitor email as Reply-To. Configure RESEND_API_KEY, ENQUIRY_FROM_EMAIL (verified company domain) and ENQUIRY_TO_EMAIL (info@paediatrictrainingsolutions.co.uk) as server-only secrets. Without them, valid requests fail closed. A successful response means provider acceptance. It does not confirm delivery or reserve a training place.

Keep the Vercel project firewall rule “Enquiry submissions” enabled. It applies a fixed window of five requests per IP per minute to paths beginning /api/enquiry across function instances. Local servers do not have this edge protection. Resend deduplicates identical submissions for 24 hours. No patient details should be entered. Enquiries are processed by Resend and the business mailbox.

Run npm run test:enquiries with Node 24 for mocked transport tests. Browser tests intercept mail submissions. After Resend accepts the business email, the server sends a separate acknowledgement to the visitor. Replies go to the business inbox. The acknowledgement excludes submitted details and uses a separate duplicate-prevention key. Only use an authorised test mailbox when testing live, because the visitor will receive an email too. A manual production test with a message beginning [TEST] sends a real labelled email and requests its delivery status in the background. Only the status is logged. A send-only key requires checking the Resend dashboard for delivery.

The prototype includes `noindex, nofollow` metadata. This is an indexing preference, not authentication. Keep any future review hosting private.

## Design and maintenance

- Next.js App Router, TypeScript, Tailwind CSS 4, Lucide and a small Motion reveal component.
- Semantic native components are sufficient for this scope; no additional shadcn component dependency was needed.
- `src/data/content.ts`: business content, course catalogue and medication detail, separate from presentation.
- `src/components/`: header/mobile navigation, buttons, page sections, form, reveal and footer.
- `src/app/globals.css`: palette, typography, layout, component styling, breakpoints and reduced-motion rules.
- `image-assets/`: private client source library. Consult the [image inventory](image-assets/IMAGE-INVENTORY.md) before placing imagery.
- `public/images/`: approved, optimised website images. The downloadable portfolio PDF remains under `public/assets/`.

Purple `#7952A3`, soft lavender surfaces, sage and butter accents, dark plum text, Georgia display headings and system sans body text form the reusable design system. The homepage uses alternating editorial compositions, simple course cards and restrained borders. Responsive layouts were checked at 1440, 1024, 768, 390 and 375px.

## Research and review

- [Current website audit](docs/current-website-audit.md)
- [Exact content inventory and source URLs](docs/content-inventory.md)
- [Asset provenance](docs/asset-manifest.json)
- [Design system](docs/design-system.md)
- [Validation report](docs/validation.md)
- [Phase 2 recommendations](docs/phase-2-recommendations.md)
- [Screenshots](qa/screenshots/)

Important source findings: the supplied `/contact-us` is a 404; the current site uses `/contact`. Direct retrieval of Medication Management returned a revised live page while the search index returned an older archive. The prototype uses the live page. Accreditation is individual to Caroline, not an organisation or course endorsement. Source imagery provenance needs owner confirmation before public launch.

## Repeat browser checks

Start the application first, then run:

```powershell
npm run qa:browser
npm run qa:a11y
```

The scripts use the locally installed Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe`. Adjust `executablePath` in the two scripts if Chrome is installed elsewhere. `QA_URL` can override the default local URL. Browser screenshots and results are written under `qa/`. The scripts verify responsive overflow, page routes, images, mobile menu/Escape, required-field and email validation, mocked enquiry submission, cleared values and browser storage. Axe checks WCAG 2 A/AA, 2.1 AA and 2.2 AA rules on representative desktop/mobile pages. Automated checks do not replace a manual accessibility audit.

## Client deployment

The sole Git remote, `origin`, is [Caroline’s repository](https://github.com/carolinemcknight40-lab/Paediatric-Training-Solutions-Ltd). Preserve the existing Git history and push to `main` without force-pushing.

After verifying the GitHub push, import this repository into a Vercel project owned by Caroline’s authorised account. Use `main` as the production branch, the repository root as the root directory, the Next.js framework preset, `npm ci` to install dependencies, and `npm run build` to build. Leave the output directory at the Next.js default. Do not link a project in another account.

There is no checked-in Vercel project or organisation identifier. Link the CLI only after confirming access to Caroline’s workspace. Canonical URLs and sitemap entries use `SITE_URL` when explicitly set; otherwise they use Vercel’s production project hostname, then the deployment hostname. Local builds fall back to `http://localhost:3000`. Set `SITE_URL` to the approved HTTPS production URL if needed and rebuild after changing it.

Restore `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` securely in the new project’s Production environment. Neither value is stored in this repository. Keep raw `image-assets/` originals, local QA captures, credentials and generated build files excluded. Git retains only the image inventory from the private library; deployment excludes the entire library.

## Google reviews configuration

1. In [Google Cloud Console](https://console.cloud.google.com/), select a project with billing enabled, enable **Places API (New)**, and create an API key restricted to **Places API (New)**. This key is for server requests. If the deployment has dedicated static egress, apply an IP restriction for that egress. [Google API key security guidance](https://developers.google.com/maps/api-security-best-practices)
2. Find and verify the Place ID for Caroline’s Paediatric Training Solutions Google Business Profile. Use the [Google Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id) and confirm the results open the intended listing.
3. In Caroline’s new Vercel project, open **Settings → Environment Variables**. Add `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` to **Production**. Add them to **Preview** only if preview deployments should also request billable reviews. For local testing, copy `.env.example` to `.env.local`, set both values and restart Next.js. Keep the values out of Git.
4. Open **Deployments**, then redeploy the latest production deployment. Open `/api/google-reviews` on that deployment and check for HTTP 200. On the homepage, scroll to **Trusted by Professionals**, verify the listing’s rating and review count, and open the read and write links to confirm they point to the correct business. [Vercel environment variable settings](https://vercel.com/docs/environment-variables/managing-environment-variables)

The homepage requests fresh data when the reviews section enters the viewport. The endpoint uses a narrow field mask, a five-second timeout and no persistent caching. It shares concurrent requests and allows up to five requests per visitor and 30 upstream calls per minute in each running Vercel instance. Configure Google Cloud API quotas for a project-wide cap. Review requests use the Place Details Enterprise + Atmosphere billing tier, and Google returns at most five reviews. [Place Details documentation](https://developers.google.com/maps/documentation/places/web-service/place-details)

HTTP 503 with `not_configured` means the deployment is missing one or both settings. For `upstream_unavailable` (502), check the Google Cloud API, billing, key restrictions and Place ID. HTTP 429 means the application rate limit was reached. The homepage displays a status message when reviews are unavailable.

Run `npm run test:reviews` with Node.js 24 for the mocked API tests. With the app running, `npm run qa:reviews` verifies the carousel at desktop, tablet and mobile widths with synthetic test data.

## Dependency note

The lockfile records the installed versions. `npm audit --omit=dev` returned zero production advisories. The full audit reported fourteen high-severity entries through one transitive **development-tooling** `picomatch` advisory, including dependent packages; the installed latest release had no patched version available at review time. The full reports are in `docs/dependency-audit.json` and `docs/production-dependency-audit.json`. Review and update tooling when an upstream patch becomes available; no incompatible downgrade was applied.
Website revision ready for deployment.
