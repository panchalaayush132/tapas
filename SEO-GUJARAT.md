# Advanced SEO Playbook — Targeting Gujarat Leads
_Tapas Devlabs · tapasdevlabs.com · Implemented Dec 2026_

## What was built into the site

### 1. Local landing pages (city × service intent)
16 static city pages, each with unique copy, localities, industries, pricing & FAQ schema:

| URL pattern | Examples |
|---|---|
| `/website-development-in-{city}` | ahmedabad, surat, vadodara, rajkot, gandhinagar, himmatnagar, morbi, bhavnagar, jamnagar, anand, bharuch, vapi, mehsana, palanpur, nadiad, surendranagar |
| `/website-development-gujarat` | State hub linking every city + industry pages |

Source of truth: `data/gujarat.js`. Add a city there → page, footer links, sitemap & schema update automatically.

### 2. Schema.org (all validated types)
- `LocalBusiness + ProfessionalService` Organization with geo (Himatnagar 23.598, 72.970), `areaServed` (16 cities + Gujarat), opening hours, `hasOfferCatalog` with ₹ prices
- Per-city `LocalBusiness` schema on every city page
- `Service` ItemList with priceCurrency INR, `FAQPage` (home, hub, every city, /faq, /pricing), `BreadcrumbList`, `WebSite`, `BlogPosting`
- **No fake review stars** — review schema only after real Google reviews exist (penalty-safe)

### 3. Technical SEO
- Canonical + hreflang (`en-IN`, `x-default`) + geo meta (`IN-GJ`, position, placename) in `components/SEO.js`
- Dynamic sitemap (`/sitemap.xml`) incl. city pages with image entries
- `robots.txt` with AI-crawler allowances; `/areas/` disallowed (pretty URLs are canonical)
- Next.js: compression, AVIF/WebP, immutable caching, security headers, `/areas/* → /website-development-in-*` 301s
- Titles/descriptions rewritten for "website development in {city}", "website cost in Gujarat", "best website developer in Gujarat" queries on home, services, pricing, contact, about, faq, blog

### 4. Content for Gujarat searches
New blog guides targeting long-tail demand:
- `website-development-cost-in-gujarat-2026` — "website banavanu shu bhav" intent
- `website-developer-ahmedabad-vs-himatnagar` — comparison intent
- `b2b-website-for-gujarat-industries` — Morbi ceramics / Surat textiles / Ankleshwar chemicals

### 5. Conversion for Gujarat leads (SEO traffic that doesn't convert is wasted)
- WhatsApp-first CTAs everywhere (`wa.me/917990386496`, pre-filled Gujarati-market message)
- Mobile sticky bottom bar: Call / WhatsApp / Get Quote (`components/StickyLeadBar.js`)
- Desktop floating WhatsApp button with pulse ring
- Lead form now captures **City (Gujarat) · Budget · Preferred reply (WhatsApp/Call/Email)** → stored + emailed + webhooked (`pages/api/contact.js`)

## Off-site actions YOU must do (highest ROI, ~1 hour)

### A. Google Business Profile (biggest local ranking factor)
1. Go to business.google.com → create profile: **Tapas Devlabs — Website Development Company in Himatnagar, Gujarat**
2. Category: *Website designer* (primary), *Software company* (secondary)
3. Address: Himatnagar, Gujarat 383001 (use service-area business — hide street address, set service area: Sabarkantha + "Gujarat")
4. Add phone +91 79903 86496, WhatsApp link, services with ₹ prices (copy from /pricing), photos of work
5. Verify — then ask every happy client for a Google review (add review link to invoices/WhatsApp)

### B. Google Search Console
1. Submit `sitemap.xml`; request indexing for: `/`, `/website-development-gujarat`, `/website-development-in-ahmedabad`, `/website-development-in-surat`, `/website-development-in-morbi`, `/blog/website-development-cost-in-gujarat-2026`
2. Weekly: check *Performance → Queries* for "website developer {city}" impressions; note striking-distance queries (position 11–20) and add a sentence answering them on that city page (`data/gujarat.js` blurb)

### C. Citations (same NAP everywhere: Tapas Devlabs · Himatnagar, Gujarat 383001 · +91 79903 86496 · tapasdevlabs@gmail.com)
- Justdial, IndiaMART (free tier), Sulekha, Clutch.co (free profile), LinkedIn Company Page, Instagram/Facebook with same bio + website link, GitHub profile link already in schema

### D. Backlinks that actually move Gujarat rankings
- Client sites: ask Amogh Supply (and future clients) for a small footer credit link "Web design by Tapas Devlabs, Gujarat" → `/website-development-gujarat`
- Directories above; Morbi/Surat industry associations' member listings; guest post on a Gujarat business blog using the cost guide as source

## Weekly 30-min routine
1. Search Console queries → update 1 city blurb or FAQ per week
2. Add 1 real client photo/review to GBP
3. 1 internal link: new blog post ↔ relevant city page + industry section
4. Check Core Web Vitals (PageSpeed Insights) — keep LCP < 2.5s on 4G

## Keyword map (primary targets)
- website development company in Gujarat · website developer Himatnagar
- website development in Ahmedabad / Surat / Vadodara / Rajkot / Morbi / Vapi …
- website cost in Gujarat · affordable website Gujarat · best website developer in Gujarat
- B2B website Morbi ceramics · textile website Surat · chemical company website Ankleshwar
