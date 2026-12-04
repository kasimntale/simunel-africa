# Deployment guide

## 1. Prerequisites

- Node.js 22 or newer
- npm access to install the dependencies in `package.json`
- A static host that serves generated route directories and supports a custom `404.html`
- Final HTTPS domain
- Web3Forms access key created for `simunelafrica@gmail.com`

## 2. Configure environment

Copy `.env.example` into the deployment platform's environment settings.

Required for public launch:

- `VITE_SITE_URL` — exact canonical HTTPS origin, no path or trailing slash
- `VITE_ALLOW_INDEXING=true` — enable only for the public launch build
- `VITE_WEB3FORMS_ACCESS_KEY` — Web3Forms key associated with the official Gmail address

Recommended/optional:

- `VITE_WEB3FORMS_HCAPTCHA_ENABLED=true` after hCaptcha is enabled for the access key in Web3Forms
- `VITE_GOOGLE_SITE_VERIFICATION`
- `VITE_GA_MEASUREMENT_ID` after analytics/privacy approval
- `VITE_OG_IMAGE_URL` for an approved absolute social image

Vite exposes variables prefixed with `VITE_` to browser code. A Web3Forms key is designed for client-side use; a Gmail password or other private mailbox credential must never be added.

## 3. Build and inspect

```text
npm install
npm run lint
npm run verify
npm run build
npm run preview
```

The build creates prerendered route HTML, `404.html`, and `robots.txt`. An indexable build also creates `sitemap.xml`. Preview builds use `noindex`. Build preview deployments separately with indexing disabled or protect them at the host. Upload only `dist/`. The `.prerender/` directory is an intermediate build output.

Inspect at least:

- `/`, `/about`, `/services`, every `/services/...` page
- `/commercial-trade`, `/network`, `/quote`, `/contact`, `/privacy`
- an unknown URL and the actual HTTP status returned by the host
- `/robots.txt` and `/sitemap.xml`
- canonical, Open Graph, Search Console, and JSON-LD output

## 4. Host routing and HTTP behavior

Upload the complete `dist` directory. Configure the host to:

- Serve generated route directories normally (for example `/about/index.html` for `/about`)
- Serve `404.html` with HTTP 404 for unknown paths
- Redirect HTTP to HTTPS
- Redirect the non-preferred hostname to the canonical hostname
- Avoid a blanket 200 rewrite for unknown URLs, which creates soft 404s
- Use long-lived immutable caching for hashed `/assets/` files and short caching for HTML, robots, and sitemap

Host-specific rewrites are deliberately not committed because the provider and domain are unconfirmed.

## 5. Web3Forms activation and delivery test

1. Create/verify the access key using the official Gmail inbox.
2. Enable hCaptcha in Web3Forms if the environment flag is true.
3. Review the Web3Forms account's retention and security settings.
4. Submit one test for logistics, Commercial Trade, and contact.
5. Confirm each descriptive subject and all labelled fields in Gmail.
6. Confirm Reply-To uses the customer's test email.
7. Check Spam, Promotions, and Updates if a message is delayed.
8. Do not announce verified email delivery until the company confirms receipt.

Official implementation references:

- https://docs.web3forms.com/getting-started/api-reference
- https://docs.web3forms.com/getting-started/customizations/custom-reply-to
- https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha

## 6. Search and analytics launch

After canonical redirects and route status codes are confirmed, verify Search Console, submit `/sitemap.xml`, and inspect representative URLs. Create eligible Google Business Profiles only after physical-office facts are confirmed.

GA4 remains absent unless configured. When configured, it loads only after visitor consent. Test that declining creates no Google Analytics request and accepting enables only the documented non-PII events.

## 7. Rollback

Retain the previous deployed artifact and environment configuration. If a production problem occurs, redeploy the last known-good artifact. Enquiry data is not stored in this application, so there is no database migration or rollback.

