# Simunel Africa Website — Codebase Dossier

## Scope

This records the application as received on 1 December 2026. It is an implementation map, not a fix list. The project contains 15 source files and seven exported HTML design references. There are no installed dependencies, lockfile, tests, `public/` directory, or Git metadata in the workspace.

## Stack and build

- React 19 mounts one client root (`src/main.tsx:L1-L5`).
- Vite 8, its React plugin, and Tailwind CSS 4 provide the build and styling (`vite.config.ts:L1-L12`; `package.json:L6-L14`).
- TypeScript/TSX uses bundler resolution and no emit (`tsconfig.json:L2-L21`).
- Design tokens, typography, animations, and component styling live in Tailwind utilities plus `src/index.css` (`src/index.css:L1-L176`). Google Fonts and Material Symbols load from the HTML shell (`index.html:L12-L15`).
- All business content is static TypeScript data (`src/data/logisticsData.ts:L3-L369`). There is no server, persistence layer, or API client.
- The Vite build copies `src/assets` if it exists (`vite.config.ts:L13-L29`), but that directory is absent.
- `@google/genai`, `lucide-react`, `motion`, `express`, and `dotenv` are declared but not imported by application code (`package.json:L12-L22`; import inventory).

## Composition and routes

`App` always renders a shared `Navbar` and `Footer`, and selects one page from `window.location.pathname` (`src/App.tsx:L50-L120`).

| URL | Component | Responsibility |
| --- | --- | --- |
| `/` | `HomePage` | hero, service/network teasers, short quote form |
| `/about` | `AboutPage` | company story and principles |
| `/services` | `ServicesPage` | service index and CTAs |
| `/services/:slug` | `ServiceDetailPage` | six static service detail variants |
| `/network` | `GlobalNetworkPage` | map and corridor claims |
| `/contact` | `ContactPage` | details and general enquiry form |
| `/quote` | `QuotePage` | full logistics quotation form |

Routing is hand-written. Known paths map to page state; every unknown top-level path renders home, and invalid service slugs render services while leaving the URL unchanged (`src/App.tsx:L14-L29`). `navigate` uses `history.pushState`, updates React state, and scrolls (`src/App.tsx:L69-L106`). There is no router, route-level splitting, server rewrite config, or custom 404.

The `design/` HTML exports are visual references. They closely match TSX typography, colors, spacing, images, page sections, and placeholder copy, but are not imported by the app.

## State and data flow

- `App` owns current page, service slug, and transient quotation prefill (`src/App.tsx:L50-L54`).
- Service CTAs pass `cargoMode` to `QuotePage` through `App` (`src/pages/ServicesPage.tsx:L80-L89`; `src/App.tsx:L80-L83`, `L117-L118`).
- The home hero instead copies origin/destination into the separate quote form on the same page (`src/pages/HomePage.tsx:L34-L42`).
- Prefill lives only in React memory; reload/direct navigation cannot preserve it.

Three controlled form surfaces exist: home quotation (`src/pages/HomePage.tsx:L375-L487`), full quotation (`src/pages/QuotePage.tsx:L103-L230`), and contact (`src/pages/ContactPage.tsx:L128-L204`). Their handlers only check required values and a simple email regex, then set a temporary success flag (`src/pages/HomePage.tsx:L44-L57`; `src/pages/QuotePage.tsx:L35-L48`; `src/pages/ContactPage.tsx:L37-L50`). No form calls `fetch`, has an HTML `action`, sends email, or stores data. There are no loading or duplicate-submission states. Current success messages do not have a delivery postcondition.

The contact “Chat on WhatsApp” control only sets a form subject, scrolls, and focuses a field (`src/pages/ContactPage.tsx:L21-L35`, `L112-L120`). The footer equivalent navigates to contact (`src/components/Footer.tsx:L41-L50`).

## Company data and copy

- Contact data is partially centralized in `OFFICE_DETAILS`, but every value is a placeholder, including an invented-domain email and unverified hours (`src/data/logisticsData.ts:L364-L369`).
- Confirmed branches are absent; only Kampala appears in the contact/footer UI (`src/pages/ContactPage.tsx:L67-L109`; `src/components/Footer.tsx:L106-L131`).
- Visible social links all route to contact rather than verified profiles (`src/components/Footer.tsx:L135-L144`).
- Six services and four trade-corridor groups include many `[Placeholder]` claims (`src/data/logisticsData.ts:L28-L269`, `L333-L361`). Nothing in the repository establishes company confirmation for named routes, customs brokerage, geographic coverage, or detailed operational techniques.
- No Commercial Trade route, page, navigation item, data model, or enquiry form exists (`src/types.ts:L1-L9`; `src/App.tsx:L14-L29`).

## SEO baseline

- One HTML shell supplies one title, description, Open Graph title/description/type, and Twitter card for every URL (`index.html:L6-L11`). `App` changes only `document.title` after rendering (`src/App.tsx:L31-L48`, `L56-L58`).
- There is no route metadata manager, canonical, Open Graph URL/image, structured data, `robots.txt`, sitemap, manifest, Search Console verification, analytics, consent, or event layer.
- All important page content requires JavaScript (`src/main.tsx:L1-L5`; `src/App.tsx:L50-L120`). No prerender/SSR/static-page generation exists.
- Links use real `href` paths, but production hosting must rewrite these paths to `index.html`; nothing in the repository establishes that.
- `ResilientImage` supplies alt text and an accessible error fallback but no intrinsic sizes, `srcset`, `sizes`, lazy loading, decoding, or fetch priority (`src/components/ResilientImage.tsx:L24-L51`). All primary images use remote Google URLs (`src/data/logisticsData.ts:L3-L26`); availability, licensing, cache policy, and source dimensions are not established.

## Privacy, accessibility, and third parties

- No Privacy Policy route/component/footer link exists (`src/types.ts:L1-L9`; `src/components/Footer.tsx:L134-L145`).
- Google Fonts and Google-hosted images are third-party requests (`index.html:L12-L15`; `src/data/logisticsData.ts:L3-L26`).
- No analytics/cookie code exists. Forms currently neither store nor transmit personal data.
- `.env.example` contains unused AI Studio boilerplate (`GEMINI_API_KEY`, `APP_URL`) and no Web3Forms, canonical URL, or analytics config (`.env.example:L1-L9`).
- Semantics are generally sound: `header`, `nav`, `main`, sections, headings, labels, status/alert roles, and accessible image fallbacks are present.
- Forms use aggregate errors but no `aria-invalid`, `aria-describedby`, per-field errors, or autocomplete. Route navigation does not move focus. Smooth scrolling does not check reduced-motion preference (`src/App.tsx:L84-L103`; `src/index.css:L172-L176`).

## Performance and tests

- Every page is eagerly imported into one client bundle (`src/App.tsx:L1-L12`).
- Remote images are neither lazy nor responsive (`src/components/ResilientImage.tsx:L43-L51`).
- Google-hosted font/icon stylesheets add third-party requests (`index.html:L12-L15`).
- No measured Lighthouse/Core Web Vitals/bundle results exist. Dependencies are absent, so this context-only pass did not run the build.
- Scripts are only `dev`, `build`, `preview`, Unix-specific `clean`, and TypeScript `lint` (`package.json:L6-L11`). No tests exist. With no lockfile, dependency resolution is not reproducible.

## Cross-cutting assumptions

1. Deployment serves `index.html` for all SPA paths — nothing found establishes it.
2. Remote image URLs remain public/stable and may be used — nothing found establishes it.
3. All detailed service/corridor claims are company-approved — nothing found establishes it.
4. Local validation means enquiry receipt — no network interaction establishes it.
5. Placeholder contact values are publishable — their labels establish the opposite.
6. A production canonical origin is available — it is not configured.
7. Search crawlers execute the client app — no prerendering establishes HTML content before JavaScript.

## Function records

- [`parseLocation`](functions/parseLocation.md)
- [`App`](functions/App.md)
- [`HomePage.handleQuoteSubmit`](functions/HomePage.handleQuoteSubmit.md)
- [`QuotePage.handleSubmit`](functions/QuotePage.handleSubmit.md)
- [`ContactPage.handleSubmit`](functions/ContactPage.handleSubmit.md)
- [`ResilientImage`](functions/ResilientImage.md)

## Open questions

- What production domain/host will be used, and does it support SPA rewrites and caching/headers?
- Which current services, named corridors, ports, airports, regions, and capabilities are explicitly confirmed?
- Are the remote images licensed/company-owned, and are originals available? Is the map artwork editable?
- What are approved hours, branch addresses, registration/licence details, and retention practices?
- Which social profiles are official?
- What Web3Forms key, canonical URL, Search Console token, and optional analytics ID will be authorized?
- Should the home hero keep prefilling its local form or navigate to `/quote` with prefill?

