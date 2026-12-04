## `handleSubmit` in src/pages/ContactPage.tsx (L37-L50)

**Purpose:** Handles local validation and feedback for general contact enquiries.

**Inputs & Assumptions:**
- `e` (`React.FormEvent`) from `#contact-form` at L128. Trust: semi-trusted UI event.
- Name, email, subject, and message. Trust: untrusted customer input.

**Outputs & Effects:**
- Prevents native submission and sets aggregate error or success state; no transmission.

---

**Block-by-Block:**

```tsx
// L38-L44
e.preventDefault();
setErrorMsg('');
if (!fullName.trim() || !email.trim() || !subject.trim() || !message.trim()) {
  setErrorMsg(...);
  return;
}
```
- **What:** Requires all four fields.
- **Why here:** Completeness precedes email validation.
- **Assumes:** Telephone/company are not needed; the form establishes their absence, not a business rule.
- **Establishes:** Remaining path has four nonblank values.
- **Depended on by:** Email check and success.

```tsx
// L45-L50
const emailPattern = ...;
if (!emailPattern.test(email.trim())) { ... return; }
setSubmitted(true);
```
- **What:** Checks basic email shape and shows success.
- **Why here:** Separates missing and malformed input feedback.
- **Assumes:** Local validation equals receipt; nothing found establishes it.
- **Establishes:** A temporary local status only.
- **Depended on by:** Status text at L185-L189.

---

**Cross-Function Dependencies:**
- No external calls.
- Caller: contact form at L128.
- Shared state: `handleWhatsAppClick` may set the subject at L21-L35.
- Invariant coupling: privacy notice, field names, Reply-To, fixed email subject, and status wording must match future processing.

**Open Questions:**
- Should the customer-facing subject remain editable alongside the fixed Web3Forms email subject?

