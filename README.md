# Simunel Africa Uganda Limited website

Production-readiness enhancement of the original Google AI Studio website for Simunel Africa Uganda Limited. The original React/Tailwind visual system, layouts, remote images, and hand-written History API routing are retained.

## Technology stack

- React 19 and TypeScript
- Vite 8
- Tailwind CSS 4 through `@tailwindcss/vite`
- Client-rendered, dependency-free application routing
- Web3Forms browser API for enquiry delivery
- Optional consent-gated Google Analytics 4

No database, authentication, CRM, administration panel, payment system, or paid upload feature is included.

## What is implemented

- Central company/contact configuration in `src/config/company.ts`
- Clickable email, telephone, and two WhatsApp contacts
- Verified Kampala main office and Kyotera, Mutukula, Masaka, and Malaba branches
- Logistics quotation, Commercial Trade, and general contact forms
- Shared Web3Forms submission service with validation, loading/error/success states, provider-response checks, and short in-memory duplicate protection
- Optional Web3Forms free hCaptcha plus a honeypot field
- Commercial Trade enquiry page (not e-commerce)
- Privacy Policy and form privacy notices
- Route-specific titles, descriptions, canonical URLs, Open Graph/Twitter metadata, JSON-LD, and no-indexed 404 view
- Build-time React prerendering, sitemap, robots file, and `404.html`
- Optional Search Console verification and consent-gated GA4 conversion events
- Lazy-loaded non-critical images and removal of unused direct dependencies

## Local development

Requirements: Node.js 22 or newer and npm.

1. Copy `.env.example` to `.env.local`.
2. Leave `VITE_SITE_URL` blank for local-only work, or set it to the final HTTPS origin when testing production SEO output.
3. Run `npm install`.
4. Run `npm run dev` and open `http://localhost:3000`.

Useful commands:

```text
npm run dev
npm run lint
npm run verify
npm run build
npm run preview
```

## Web3Forms activation

1. Create a free access key at https://web3forms.com using `simunelafrica@gmail.com` and complete email verification.
2. Put the key in `VITE_WEB3FORMS_ACCESS_KEY` in the hosting environment. A Gmail password is never required.
3. Optionally enable hCaptcha for the same form in the Web3Forms dashboard, then set `VITE_WEB3FORMS_HCAPTCHA_ENABLED=true`.
4. Build and deploy the site.
5. Submit one enquiry of each type and have the company confirm receipt. Until that confirmation, email delivery must be reported as unverified.

Without an access key, the forms deliberately show an activation message and provide email/WhatsApp alternatives; they never simulate success.

## Production configuration

See `.env.example` and [DEPLOYMENT.md](DEPLOYMENT.md). Set the confirmed origin in `VITE_SITE_URL` and set `VITE_ALLOW_INDEXING=true` for launch. Preview builds carry a `noindex` directive that crawlers can read.

## Documentation

- [SEO_STRATEGY.md](SEO_STRATEGY.md)
- [CLIENT_REQUIREMENTS.md](CLIENT_REQUIREMENTS.md)
- [DEPLOYMENT.md](DEPLOYMENT.md)
- [TEST_REPORT.md](TEST_REPORT.md)

