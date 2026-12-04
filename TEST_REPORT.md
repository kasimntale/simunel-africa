# Test report

## Branding and prerendering follow-up · 2 December 2026

- The installed dependency tree and TypeScript check passed. Vite built the React client and prerendered 14 content routes plus the custom 404 page. The measured client JavaScript for the indexing test build was 332.84 kB, or 93.47 kB gzip. CSS was 36.51 kB, or 7.05 kB gzip.
- The indexing-enabled test build passed 25 automated checks, including unique titles and H1s, parseable organization JSON-LD, internal links, canonical-to-sitemap agreement, and indexing exclusions. The test origin was temporary and is not a deployment setting.
- Local Vite preview returned HTTP 200 with page content for all 14 direct content URLs and HTTP 404 for two missing paths. Production responses and redirects depend on the final host.
- Mocked Web3Forms requests verified the three renamed subjects, sender label, Reply-To, and duplicate suppression. Live inbox delivery was not exercised.
- The asset inventory contains 11 remote images. The host could not be reached to inspect their pixels. No image file or URL changed. The container requires the original file for a lettering-only edit.
- Baseline Chrome capture failed when its GPU process exited. Desktop, tablet and mobile visual comparison, interactive browser testing, and Lighthouse remain unverified. Layout and styling classes were retained by source inspection.

## Earlier implementation record · 1 December 2026

Date: 1 December 2026  
Environment: Windows workspace, Node.js 24.15.0, restricted external package registry

## Baseline

The original Google AI Studio reference HTML files in `design/` were preserved unchanged as the visual baseline. Automated PNG capture was attempted before source changes, but the installed headless Chrome process could not complete inside this sandbox and the computer-use runtime required by the available skill was not exposed. The original TSX was confirmed to closely follow the reference HTML during source review.

## Completed verification

- Entire source, package, configuration, design-reference, style, and route structure inspected
- Public company research performed using exact name, email, numbers, and locations; no unsupported company facts added
- Official Web3Forms API, Reply-To, spam protection, React/client-side behavior, and error guidance reviewed
- Official Google JavaScript SEO, canonical, structured-data, and consent guidance reviewed
- Uganda Data Protection and Privacy Act, 2019 and Regulations, 2021 reviewed for policy scope
- Native static verification script added and run without application dependencies
- `npm test` completed successfully: 18/18 static checks passed
- Node syntax checks passed for the verification script, Vite configuration, company configuration, analytics service, and enquiry service
- Manual source review performed for company data, clickable contacts, routes, form fields, missing-key behavior, duplicate protection, metadata, JSON-LD, sitemap/robots generation, privacy links, analytics event contents, and absence of legacy simulated-success messages

## Functional test status

| Area | Status | Notes |
| --- | --- | --- |
| Central company configuration | Verified statically | Email, three telephones, two WhatsApp numbers, main office, and four branches present |
| Navigation/routes | Verified statically | Commercial Trade, Privacy, and 404 routes added; real href values retained |
| Quote prefill | Verified by code path | Homepage passes origin/destination; service links pass cargo mode |
| Required form fields | Verified statically | Native required/email controls and labelled fields present |
| Loading/error/success states | Verified statically | Success depends on Web3Forms `success: true` response |
| Duplicate prevention | Verified statically | Disabled loading buttons plus two-minute hashed successful-payload window |
| Missing Web3Forms key | Verified statically | Returns configuration error and alternatives; no fake success |
| Contact links | Verified statically | `mailto:`, `tel:`, and `wa.me` destinations generated from central config |
| Social links | Verified statically | Empty profiles are filtered and hidden |
| Privacy notices/policy | Verified statically | Present on all forms and footer |
| SEO metadata/JSON-LD | Verified statically | Route manager plus build-time metadata shells |
| Sitemap/robots/404 build output | Code verified, build pending | Requires installed packages and configured production URL |
| Analytics consent/events | Verified statically | GA loads only after consent; no form values passed |
| Image lazy loading | Verified statically | Hero eager/high priority; other resilient images lazy by default |

## Blocked or not claimed

- `npm install` could not access `registry.npmjs.org` (`EACCES`) in this managed workspace; no `node_modules` or package lock was available.
- `npm run lint` was attempted and stopped because the local `tsc` executable is unavailable without installed dependencies.
- `npm run build` was attempted and stopped because the local `vite` executable is unavailable without installed dependencies.
- TypeScript lint, Vite production build, local browser rendering, responsive screenshots, Lighthouse/Core Web Vitals, and rendered accessibility checks therefore could not be completed here.
- No Web3Forms access key was supplied. Live API submission and Gmail receipt were not tested.
- No production domain/host was supplied. Canonicals, redirects, HTTP status behavior, Search Console, sitemap submission, analytics collection, and deployment were not tested live.
- No Lighthouse score, email delivery, deployment success, indexation, traffic, or ranking result is claimed.

## Required pre-launch retest

After dependencies and client configuration are available:

1. Run `npm run lint`, `npm run verify`, and `npm run build`.
2. Run the preview and check every desktop/mobile route against `design/`.
3. Test empty, invalid-email, valid, repeated-click, provider-error, offline, and missing-key form paths.
4. Confirm homepage/service quotation prefilling.
5. Confirm all contact destinations and unavailable social links.
6. Validate JSON-LD with Schema Markup Validator/Rich Results Test and inspect canonical/OG tags.
7. Crawl the deployed site for broken links/assets and verify real 404 responses.
8. Run Lighthouse on representative mobile and desktop pages and record measured results.
9. Confirm all three emails in the company inbox before sign-off.

