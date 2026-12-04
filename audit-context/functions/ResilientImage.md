## `ResilientImage` in src/components/ResilientImage.tsx (L12-L54)

**Purpose:** Renders an image and replaces it with an accessible themed placeholder after a load error.

**Inputs & Assumptions:**
- `src` and `alt` (strings) plus optional presentation/fallback props. Trust: trusted internal repository data in current callers.
- Assumes one failed `src` need not be retried if the prop changes; nothing resets `hasError`.

**Outputs & Effects:**
- Initially renders `<img referrerPolicy="no-referrer">`.
- On error, writes local state and renders a `role="img"` fallback.

---

**Block-by-Block:**

```tsx
// L20-L42
const [hasError, setHasError] = useState(false);
if (hasError) { return <div role="img" aria-label={alt}>...</div>; }
```
- **What:** Tracks load failure and returns accessible fallback content.
- **Why here:** The failure branch must precede normal rendering.
- **Assumes:** Callers supply meaningful alt text; current calls do.
- **Establishes:** Failed remote images do not remain native broken-image controls.
- **Depended on by:** All page imagery.

```tsx
// L44-L51
<img src={src} alt={alt} referrerPolicy="no-referrer" onError={() => setHasError(true)} className={className} />
```
- **What:** Loads the requested image.
- **Why here:** Normal path until an error occurs.
- **Assumes:** Remote hosts permit embedding and URLs remain available; nothing found establishes it.
- **Establishes:** Browser image semantics and alt text.
- **Depended on by:** Layout and visual design.

---

**Cross-Function Dependencies:**
- Browser image loader (external-black-box) determines success/error.
- Callers: all pages and `QuoteBannerSection` use URLs from `IMAGES` or service data.
- Shared state: local only.
- Invariant coupling: aspect-ratio wrappers mitigate some layout shift, but loading and dimensions are not centralized.

**Open Questions:**
- Are licensed local originals available for responsive variants?
- Should error state reset when `src` changes?

