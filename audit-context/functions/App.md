## `App` in src/App.tsx (L50-L121)

**Purpose:** Owns routing, quote prefill, document titles, shared chrome, and page selection.

**Inputs & Assumptions:**
- Browser location/history/document/scroll APIs. Trust: semi-trusted platform state.
- Static components and service data. Trust: trusted repository code.
- `#root` exists (`index.html:L17`); History API availability has no runtime guard.

**Outputs & Effects:**
- Renders one page under shared header/footer.
- Writes document title, browser history, scroll position, and React state.
- Registers and removes a `popstate` listener.

---

**Block-by-Block:**

```tsx
// L51-L54
const initial = parseLocation();
const [currentPage, setCurrentPage] = useState(initial.page);
const [activeServiceSlug, setActiveServiceSlug] = useState(initial.serviceSlug);
const [quotePrefill, setQuotePrefill] = useState(undefined);
```
- **What:** Initializes route and transient prefill state.
- **Why here:** Effects and rendering need these values.
- **Assumes:** `parseLocation` returns a valid state; its validated/fallback paths establish it.
- **Establishes:** First-render route state; prefill is empty even if URL search data exists.
- **Depended on by:** Effects, navigation, page rendering.

```tsx
// L56-L67
useEffect(() => { document.title = getPageTitle(...) }, [...]);
useEffect(() => { ... addEventListener('popstate', handlePopState) ... }, []);
```
- **What:** Synchronizes title and back/forward state.
- **Why here:** Effects run after render and clean up listeners.
- **Assumes:** A post-render title is sufficient SEO metadata; nothing found establishes descriptions or pre-rendered metadata.
- **Establishes:** Title changes with page/slug; history traversal updates route state.
- **Depended on by:** Browser UX.

```tsx
// L69-L106
const navigate = useCallback((page, options) => { ... }, [activeServiceSlug]);
```
- **What:** Builds paths, stores optional prefill, pushes history, updates state, and scrolls.
- **Why here:** Centralizes all SPA navigation.
- **Assumes:** Hosting serves direct requests for generated paths; nothing found establishes it.
- **Establishes:** In-session URL/page synchronization.
- **Depended on by:** Header, footer, pages, and CTAs.

```tsx
// L108-L120
return (<div>... conditional pages ...</div>);
```
- **What:** Renders shared chrome and one page branch.
- **Why here:** Composition root.
- **Assumes:** All `PageRoute` values are covered; current branches cover the union in `src/types.ts:L1-L9`.
- **Establishes:** Header/footer persist between routes.
- **Depended on by:** Entire UI.

---

**Cross-Function Dependencies:**
- `parseLocation`, `getPageTitle` (internal): must cover route/slug state.
- Browser history and scroll APIs (external-black-box).
- Caller: `src/main.tsx:L5`.
- Shared state: page components receive `navigate`; `QuotePage` receives prefill.
- Invariant coupling: route union, parser, path builder, titles, nav, and render branches must stay synchronized.

**Open Questions:**
- Should navigation derive state from the URL, manage focus, and respect reduced motion?
- How should route metadata and 404s be represented within this Vite SPA?

