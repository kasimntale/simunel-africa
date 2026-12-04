## `parseLocation` in src/App.tsx (L14-L29)

**Purpose:** Converts the browser pathname into the page discriminator and active service slug used by `App`.

**Inputs & Assumptions:**
- Implicit `window.location.pathname` (string), browser-controlled. Trust: untrusted.
- Browser environment is required; the Vite client entry establishes it for current use.
- A service slug is only accepted when `SERVICE_BY_SLUG[slug]` exists (L20-L22).

**Outputs & Effects:**
- Returns `{ page, serviceSlug }`; no writes or network calls.
- Unknown service slugs map to services. Every other unknown path maps to home.

---

**Block-by-Block:**

```tsx
// L15
const path = window.location.pathname.replace(/\/+$/, '') || '/';
```
- **What:** Removes trailing slashes and normalizes the empty result to root.
- **Why here:** All comparisons need the normalized path.
- **Assumes:** Query/hash handling is unnecessary because `pathname` excludes both.
- **Establishes:** `/about` and `/about/` match identically.
- **Depended on by:** Every later branch.

```tsx
// L16-L26
if (path === '/about') ...
if (path.startsWith('/services/')) {
  const slug = path.replace('/services/', '') as ServiceSlug;
  if (SERVICE_BY_SLUG[slug]) ...
  return { page: 'services', serviceSlug: 'sea-freight' };
}
```
- **What:** Maps static paths and validates dynamic service slugs against static data.
- **Why here:** Specific service matching occurs before fallback.
- **Assumes:** The cast itself is not validation; the record lookup supplies runtime validation.
- **Establishes:** `service-detail` always carries a known slug.
- **Depended on by:** Initial state and browser history handling.

```tsx
// L27-L28
if (path === '/quote') return ...;
return { page: 'home', serviceSlug: 'sea-freight' };
```
- **What:** Handles the last route and makes the function total.
- **Why here:** It is the fallback.
- **Assumes:** Unknown URLs should show home; nothing found establishes that.
- **Establishes:** A page is always returned.
- **Depended on by:** `App` rendering.

---

**Cross-Function Dependencies:**
- `SERVICE_BY_SLUG` (internal): its reduce at `src/data/logisticsData.ts:L271-L277` must include every valid slug.
- Callers: `App` at L51 and `handlePopState` at L61-L65.
- Shared state: none; reads browser location and static data.
- Invariant coupling: route types, parser, navigation path builder, and render branches must evolve together.

**Open Questions:**
- Should unknown and invalid service URLs render a custom 404 or redirect?

