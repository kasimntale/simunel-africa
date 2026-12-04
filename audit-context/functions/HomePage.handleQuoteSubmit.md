## `handleQuoteSubmit` in src/pages/HomePage.tsx (L44-L57)

**Purpose:** Handles the short homepage quotation form's local validation and feedback.

**Inputs & Assumptions:**
- `e` (`React.FormEvent`) from the form at L375. Trust: semi-trusted UI event.
- Name, email, origin, destination, and optional component state. Trust: untrusted customer input.
- Assumes a simple regex is sufficient UI email validation; no provider/server validation exists.

**Outputs & Effects:**
- Prevents native submission; clears/sets error state; may set success state.
- Makes no network call, persists no data, and does not clear fields.

---

**Block-by-Block:**

```tsx
// L45-L50
e.preventDefault();
setQuoteError('');
if (!fullName.trim() || !email.trim() || !quoteOrigin.trim() || !quoteDestination.trim()) {
  setQuoteError(...);
  return;
}
```
- **What:** Stops native delivery and requires four trimmed fields.
- **Why here:** Completeness precedes email format validation.
- **Assumes:** All other shipment data is optional; nothing found establishes that.
- **Establishes:** Remaining path has nonblank name, email, origin, and destination.
- **Depended on by:** Email check and success state.

```tsx
// L51-L57
const emailPattern = ...;
if (!emailPattern.test(email.trim())) { ... return; }
setQuoteSubmitted(true);
```
- **What:** Checks basic email shape and presents success.
- **Why here:** Email existence was already established.
- **Assumes:** Validation means receipt; nothing found establishes transmission.
- **Establishes:** A local flag only, reset after 12 seconds at L27-L32.
- **Depended on by:** The form's status message.

---

**Cross-Function Dependencies:**
- No external calls.
- Caller: homepage quote form at L375.
- Shared state: a timer resets success at L27-L32.
- Invariant coupling: required indicators, validation, provider payload, and status wording must match.

**Open Questions:**
- Which fields are required for an actionable logistics quotation?
- Should this short form remain or hand off to the full form with prefill?

