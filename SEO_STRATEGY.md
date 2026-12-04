# SEO strategy

## Current implementation

Vite builds static HTML from the existing React pages, including main content, links and a shared metadata and structured-data definition. React hydrates the pages in the browser.

- Real crawlable `<a href>` navigation with History API enhancement
- Clean descriptive paths and full route-specific HTML in the production build
- Unique titles, descriptions, headings, canonical URLs, Open Graph, and Twitter metadata
- Organization, WebSite, generic Service, and BreadcrumbList JSON-LD using verified data only
- Canonical-only sitemap with a configured origin and explicit indexing opt-in
- Custom `404.html` and a no-indexed application 404 view
- Descriptive image alternatives and lazy loading outside the initial hero
- Internal links across services, Commercial Trade, quotation, network, contact, and privacy pages

Google recommends crawlable links, unique titles/descriptions, clear canonicals, and prerendering where practical for JavaScript sites. References:

- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://developers.google.com/search/docs/appearance/structured-data/breadcrumb
- https://developers.google.com/search/docs/appearance/establish-business-details

## Search intent map

No search-volume figures are claimed. Candidate terms must be validated against the company's confirmed service scope before any page is expanded.

| Page | Primary intent | Candidate terminology |
| --- | --- | --- |
| Home | Company and broad capability discovery | international logistics company; logistics and commercial trade |
| Services | Logistics requirement discovery | freight coordination; cargo transportation; cross-border logistics |
| Individual service pages | Specific service enquiry | road freight; sea freight; air freight; customs clearance; cargo handling |
| Commercial Trade | Commercial requirement enquiry | import and export company; international procurement; product sourcing |
| Network | Regional trust/location | logistics company in Uganda; logistics company Kampala; East Africa logistics |
| Quote | Conversion | request freight quote; logistics quotation |
| Contact | Brand/navigation | Simunel Africa Uganda Limited contact |

Service detail URLs remain accessible with `noindex` and are omitted from the sitemap until the company confirms their operating scope. FIATA terminology informed the distinction between freight planning, transport modes, handling and customs. The keyword priorities reflect enquiry intent inferred from that terminology. [FIATA freight forwarding terminology](https://fiata.org/about-freight-forwarding/)

### Page titles and descriptions

The brand name below is **Simunel Africa Uganda Limited**. The shared implementation in `src/components/SeoManager.tsx` contains the exact titles and descriptions used in HTML.

| Route | Title before the brand suffix | Description focus |
| --- | --- | --- |
| `/` | International Logistics & Commercial Trade (brand first) | Freight enquiries, sourcing and cross-border trade |
| `/about` | About [brand] · Kampala, Uganda | Kampala company profile and commercial audiences |
| `/services` | Logistics Enquiries & Freight Coordination | Cargo requirements and import-export coordination |
| `/commercial-trade` | Commercial Trade Enquiries | Submit sourcing, import, export or procurement requirements |
| `/network` | Uganda Office Network | Find Kampala and the four branches |
| `/contact` | Contact [brand] · Email, Phone & WhatsApp | Choose a direct contact method or enquiry form |
| `/quote` | Request a Logistics Quote | Provide route, cargo details, service and dates |
| `/privacy` | Privacy Policy | Understand how the website handles enquiry information |
| `/services/road-freight` | Road Freight Enquiries | Overland route, borders and delivery |
| `/services/sea-freight` | Sea Freight Enquiries | Container options, ports and documents |
| `/services/air-freight` | Air Freight Enquiries | Air cargo, routing, handling and timing |
| `/services/customs-clearance` | Customs Clearance Enquiries | Documentation and border-processing requirements |
| `/services/import-export` | Import and Export Enquiries | Sourcing and import or export requirements |
| `/services/cargo-handling` | Cargo Handling Enquiries | Loading, consolidation and staging requirements |

### Ongoing marketing opportunities

- Ask the Uganda Freight Forwarders Association and FIATA about eligible membership and directory inclusion after verifying credentials. Consider a Uganda business chamber listing if membership is confirmed. Publish consistent company and contact details.
- Earn referrals through real partner listings, industry event participation and co-authored guides with verified commercial partners. Obtain permission before publishing partner names or customer examples.
- Publish a freight quote checklist, a guide to cargo dimensions and packing details, and a product sourcing enquiry checklist. Add corridor or customs content when operating scope and specialist review are available.

## International and regional positioning

- Use international commercial English and welcome enquiries from any country.
- Retain Uganda, Kampala, Kyotera, Mutukula, Masaka, and Malaba as verified regional signals.
- Do not use `hreflang` unless genuine translated or localized pages exist.
- Do not create duplicate country pages. Future pages should answer materially different, verified customer needs.
- Consider future content about confirmed corridors, commodities, documentation, and case studies only after operational evidence is supplied.

## Search Console and indexing

1. Confirm the canonical HTTPS domain, set `VITE_SITE_URL`, and enable `VITE_ALLOW_INDEXING` for the launch build.
2. Create a Search Console Domain property and complete DNS verification, or set the HTML-tag content in `VITE_GOOGLE_SITE_VERIFICATION`.
3. Deploy, then inspect `robots.txt`, `sitemap.xml`, canonical tags, and route status codes.
4. Submit `/sitemap.xml` in Search Console.
5. Inspect representative URLs and request indexing after the content is approved.
6. Monitor indexing, Core Web Vitals, search queries, and manual actions. A sitemap helps discovery but does not guarantee indexing or rankings.

## Local SEO

- Create or claim Google Business Profiles only for eligible, staffed physical offices.
- Confirm exact addresses, opening hours, telephone allocation, signage, and customer-facing availability first.
- Keep business name, address, and telephone details consistent across the website and verified listings.
- Do not create virtual, duplicate, or unstaffed listings.

## Analytics

Set `VITE_GA_MEASUREMENT_ID` only after the company approves analytics. The tag loads after explicit acceptance and records these non-PII events:

- `quotation_submit_success`
- `commercial_trade_submit_success`
- `contact_submit_success`
- `whatsapp_click`
- `telephone_click`
- `email_click`

No names, emails, telephone numbers, messages, cargo, products, or form values are sent to analytics. Google's consent guidance: https://developers.google.com/tag-platform/security/guides/consent

## Hosting verification

Configure the host to serve route HTML on direct requests, return HTTP 404 for missing pages, and redirect hostname and slash variants consistently. Inspect response headers, canonical URLs and the rendered page in Search Console after deployment.

