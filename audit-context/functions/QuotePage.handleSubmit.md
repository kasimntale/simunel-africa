## `handleSubmit` in src/pages/QuotePage.tsx (L35-L48)

**Purpose:** Handles local validation and feedback for the dedicated logistics quote form.

**Inputs & Assumptions:**
- `e` (`React.FormEvent`) from the form at L103. Trust: semi-trusted UI event.
- Controlled customer fields at L11-L18. Trust: untrusted.
- Prefill may originate from internal service data or earlier customer input; it is not additionally trusted.

**Outputs & Effects:**
- Prevents native submission and updates error/success state; no external request.

---

**Block-by-Block:**

```tsx
// L36-L42
e.preventDefault();
setErrorMsg('');
if (!fullName.trim() || !email.trim() || !origin.trim() || !destination.trim()) {
  setErrorMsg(...);
  return;
}
```
- **What:** Requires four core values.
- **Why here:** Completeness precedes format validation.
- **Assumes:** Other quote fields may be optional; nothing found establishes the business rule.
- **Establishes:** The remaining path has nonblank core fields.
- **Depended on by:** Email check and success.

```tsx
// L43-L48
const emailPattern = ...;
if (!emailPattern.test(email.trim())) { ... return; }
setSubmitted(true);
```
- **What:** Validates basic email shape, then declares local success.
- **Why here:** Missing-data feedback has already returned.
- **Assumes:** No network/provider error can occur because no request exists.
- **Establishes:** A 12-second UI flag, not delivery.
- **Depended on by:** “Quotation request received” status at L216-L220.

---

**Cross-Function Dependencies:**
- No external calls.
- Caller: quote form at L103.
- Shared state: prefill effects at L22-L26 update fields read here.
- Invariant coupling: form schema, outbound payload, and success copy must align.

**Open Questions:**
- How should missing required shipment fields be fitted into the preserved layout?
- What Web3Forms key and activation/test procedure will be used?

