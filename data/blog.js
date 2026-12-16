export const posts = [
    {
        slug: 'core-web-vitals-in-practice',
        title: 'Core Web Vitals in Practice: What Actually Slows Sites Down',
        excerpt:
            'LCP, INP, and CLS usually fail for simple structural reasons — unoptimized assets, heavy client bundles, and unreserved layout space.',
        category: 'Performance',
        author: 'Aayushya Panchal',
        date: '2026-09-14',
        readingMinutes: 4,
        coverImage: '/images/studio-workspace.jpg',
        coverAlt: 'Minimalist engineering desk with laptop, mechanical keyboard, and warm daylight shadows',
        tags: ['Performance', 'Next.js', 'CWV'],
        body: [
            {
                type: 'p',
                text: 'Most slow websites are not slow because of a missing micro-optimization. They are slow because above-the-fold content waits on heavy JavaScript, oversized images, or unstyled web fonts.',
            },
            {
                type: 'h2',
                text: 'Largest Contentful Paint starts with markup',
            },
            {
                type: 'p',
                text: 'If the primary headline and hero media are rendered statically in HTML and fonts are self-hosted via next/font, the browser can paint meaningful content immediately without blocking on hydration.',
            },
            {
                type: 'h2',
                text: 'Interaction to Next Paint is a main-thread budget',
            },
            {
                type: 'p',
                text: 'Avoiding expensive WebGL backgrounds, constant scroll-listener state updates, and oversized animation wrappers keeps interactions responsive even on mid-range mobile hardware.',
            },
            {
                type: 'h2',
                text: 'Zero layout shift',
            },
            {
                type: 'p',
                text: 'Reserve explicit dimensions for images and cards, load fonts with swap + metric adjustments, and keep above-the-fold layouts deterministic across breakpoints.',
            },
        ],
    },
    {
        slug: 'b2b-industrial-web-design',
        title: 'Designing Credible B2B & Industrial Websites',
        excerpt:
            'Industrial buyers do not want marketing fluff or glowing gradients — they want clear product grades, logistics clarity, and fast inquiry paths.',
        category: 'Architecture',
        author: 'Janmey Pandya',
        date: '2026-08-18',
        readingMinutes: 4,
        coverImage: '/images/amogh-case.jpg',
        coverAlt: 'Raw white quartz crystals beside an aluminum laptop on travertine stone',
        tags: ['B2B', 'Information Architecture', 'Design'],
        body: [
            {
                type: 'p',
                text: 'When we built the web presence for Amogh Supply, the first decision was restraint. Procurement teams and international buyers evaluate suppliers in seconds.',
            },
            {
                type: 'h2',
                text: 'Lead with specifications, not slogans',
            },
            {
                type: 'ul',
                items: [
                    'Clear catalog grouping by mineral and industrial application',
                    'Readable chemical purity and mesh-size framing',
                    'Direct dispatch and port logistics context (Mundra / Kandla)',
                    'Low-friction sample and quote request flow',
                ],
            },
            {
                type: 'h2',
                text: 'Restraint builds trust',
            },
            {
                type: 'p',
                text: 'Clean typography, consistent spacing, and factual copy communicate operational maturity far better than decorative visual noise.',
            },
        ],
    },
    {
        slug: 'why-we-publish-pricing',
        title: 'Why We Publish Starting Prices Upfront',
        excerpt:
            'Clear baseline pricing saves everyone time and keeps early discovery conversations focused on scope and technical fit.',
        category: 'Studio',
        author: 'Janmey Pandya',
        date: '2026-07-08',
        readingMinutes: 3,
        coverImage: '/images/service-commerce.jpg',
        coverAlt: 'Matte ceramic vessels and brushed anodized aluminum sample blocks on limestone',
        tags: ['Studio', 'Pricing', 'Process'],
        body: [
            {
                type: 'p',
                text: 'Most web studios hide pricing behind a discovery call. We prefer listing realistic starting baselines right on our pricing page.',
            },
            {
                type: 'h2',
                text: 'Better discovery calls',
            },
            {
                type: 'p',
                text: 'When a client reaches out already knowing the baseline investment for a landing page, CMS portal, e-commerce store, or streaming build, the very first call can focus on architecture, timeline, and real requirements.',
            },
            {
                type: 'h2',
                text: 'Scope dictates the final quote',
            },
            {
                type: 'p',
                text: 'Starting packages establish the floor. Custom integrations, ERP syncs, or multi-region commerce flows are scoped transparently in a written statement of work before any build starts.',
            },
        ],
    },
    {
        slug: 'website-development-cost-in-gujarat-2026',
        title: 'Website Development Cost in Gujarat (2026): Honest Price Guide',
        excerpt:
            'What a business website actually costs in Ahmedabad, Surat, Rajkot or Himatnagar in 2026 — from a ₹7,999 single-page site to custom e-commerce and OTT platforms.',
        category: 'Architecture',
        author: 'Janmey Pandya',
        date: '2026-11-18',
        readingMinutes: 6,
        tags: ['Website Cost Gujarat', 'Pricing', 'Ahmedabad', 'Surat'],
        body: [
            { type: 'p', text: 'Every week a trader from Morbi, a textile unit from Surat or a doctor from Vadodara asks us the same question: "website banavanu shu bhav?" — what will a website cost? Here is the honest, itemised answer we give on WhatsApp, published so you can budget before you call anyone.' },
            { type: 'h2', text: 'Typical website prices in Gujarat in 2026' },
            { type: 'ul', items: [
                'Single-page business website (profile, services, WhatsApp enquiry): ₹7,999 onwards',
                'Multi-page corporate portal with CMS (5–10 pages you can edit): ₹12,999 onwards',
                'E-commerce store with Razorpay, cart and order emails: ₹47,999 onwards',
                'Custom web app / OTT streaming platform: ₹1,45,999 onwards',
                'Domain (.in / .com) + hosting: roughly ₹2,000–₹6,000 per year, billed at cost',
            ] },
            { type: 'h2', text: 'Why do quotes from ₹3,000 to ₹3,00,000 all exist?' },
            { type: 'p', text: 'A ₹3,000 template site and a ₹50,000 custom Next.js site look similar in a screenshot. They differ underneath: speed on Jio 4G, Google ranking structure, security, and who owns the code. If your buyers search "website developer near me" in Ahmedabad or "ceramic tiles manufacturer Morbi" on mobile, the slower template simply never gets found.' },
            { type: 'h2', text: 'What should you actually pay for?' },
            { type: 'ul', items: [
                'Load speed under 2 seconds on mobile — buyers will not wait',
                'Basic local SEO: Google Business Profile alignment, city pages, schema markup',
                'WhatsApp + call enquiry on every screen, especially mobile',
                'Full code and domain ownership in your name — zero lock-in',
                '30 days of post-launch support for fixes',
            ] },
            { type: 'p', text: 'At Tapas Devlabs we publish starting prices and scope everything in writing before kickoff. If you are comparing website cost in Gujarat, send us a WhatsApp message with your business type and city — we reply within one business day with an honest range, no sales pressure.' },
        ],
    },
    {
        slug: 'website-developer-ahmedabad-vs-himatnagar',
        title: 'Ahmedabad Agency vs Himatnagar Studio: Where Should Gujarat Businesses Build Their Website?',
        excerpt:
            'Big-city agency overhead vs a founder-led North Gujarat studio — how to choose a website developer in Gujarat without overpaying or getting locked in.',
        category: 'Studio',
        author: 'Aayushya Panchal',
        date: '2026-11-05',
        readingMinutes: 5,
        tags: ['Website Developer Gujarat', 'Ahmedabad', 'Himatnagar', 'Local SEO'],
        body: [
            { type: 'p', text: 'Ahmedabad has Gujarat\'s largest concentration of web agencies — and their largest overheads. SG Highway rent, account managers and sales teams all get added to your invoice. In Himatnagar, our two founders scope, design and code every project themselves. The work is the same Next.js craft; the bill is not.' },
            { type: 'h2', text: 'When a big Ahmedabad agency makes sense' },
            { type: 'ul', items: [
                'You need 20+ staff, on-site workshops and multiple departments',
                'A tender or enterprise compliance process requires a large vendor',
                'You are an IT company hiring a white-label production partner',
            ] },
            { type: 'h2', text: 'When a founder-led Gujarat studio wins' },
            { type: 'ul', items: [
                'You talk directly to the people building your site — no telephone game',
                'Your budget is ₹10,000–₹1,50,000 and every rupee should go into the product',
                'You need Gujarati-market understanding: WhatsApp-first buyers, mobile-first traffic, local search',
                'You want 100% code ownership and no monthly lock-in',
            ] },
            { type: 'p', text: 'Location no longer limits delivery. Our clients in Surat, Rajkot, Vadodara and Vapi review live staging links weekly — the same artefact an Ahmedabad agency would show you, without the commute or the overhead. And if you are in Sabarkantha, Mehsana or Palanpur, you can simply meet us in Himatnagar.' },
            { type: 'h2', text: 'The honest checklist' },
            { type: 'p', text: 'Ask any website developer in Gujarat three questions: Who owns the domain and code? How fast will it load on a ₹10,000 Android phone? And can I see a live client site you shipped? Judge the answers, not the office address.' },
        ],
    },
    {
        slug: 'b2b-website-for-gujarat-industries',
        title: 'What Makes a B2B Website Work for Gujarat\'s Industries?',
        excerpt:
            'Morbi ceramics, Surat textiles, Ankleshwar chemicals, Sabarkantha minerals — the specification-first website patterns that turn Gujarat industrial buyers into enquiries.',
        category: 'Architecture',
        author: 'Janmey Pandya',
        date: '2026-10-22',
        readingMinutes: 5,
        tags: ['B2B Website', 'Morbi', 'Surat Textile', 'Industrial SEO'],
        body: [
            { type: 'p', text: 'Gujarat manufactures for India and the world — yet most industrial websites read like brochures nobody can verify. A procurement manager in Dubai or Rotterdam evaluating a Morbi tile maker, or a trader checking an Ankleshwar chemical supplier, decides in under a minute. Your website must answer, instantly: what exactly do you make, to what specification, and how fast can you dispatch?' },
            { type: 'h2', text: 'Lead with specification, not slogans' },
            { type: 'ul', items: [
                'Ceramics (Morbi): tile sizes, water absorption, finishes, loading photos',
                'Textiles & diamonds (Surat): fabric counts, clarity grades, catalogue PDFs on WhatsApp',
                'Chemicals (Ankleshwar, Vapi, Bharuch): purity, CAS numbers, certifications, MSDS on request',
                'Minerals (Sabarkantha): SiO₂ %, mesh size, port logistics via Mundra/Kandla',
                'Engineering (Rajkot): machine capacity, tolerances, installation support',
            ] },
            { type: 'h2', text: 'Make enquiry one tap' },
            { type: 'p', text: 'Gujarat\'s buyers live on WhatsApp. A sticky WhatsApp button, a click-to-call header on mobile, and product pages that pre-fill the enquiry message ("I want a quote for 300×600 glazed tiles") convert far better than a generic contact form buried at the footer.' },
            { type: 'h2', text: 'Rank where buyers search' },
            { type: 'p', text: 'Industrial buyers search like "ceramic tiles manufacturer in Morbi" or "quartz powder supplier Gujarat". City + industry pages, structured product data and fast mobile loading are what turn that search into your enquiry. That is exactly how we built Amogh Supply\'s B2B presence — and how we approach every Gujarat industrial website.' },
        ],
    },
]

export function getPost(slug) {
    return posts.find((p) => p.slug === slug)
}
