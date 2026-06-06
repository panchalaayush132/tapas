export const projects = [
    {
        slug: 'nova-ecommerce',
        title: 'Nova — Headless E-commerce',
        category: 'E-commerce',
        year: '2026',
        client: 'Nova Apparel',
        summary:
            'A headless storefront on Next.js with sub-second catalog loads, custom cart drawer, and Stripe + Razorpay split-checkout.',
        cover: 'linear-gradient(135deg, #7c5cff 0%, #3de3c9 100%)',
        accent: '#7c5cff',
        monogram: 'Nv',
        tags: ['Next.js', 'Stripe', 'Shopify Headless', 'Tailwind'],
        metrics: [
            { label: 'LCP', value: '0.8s' },
            { label: 'Conversion uplift', value: '+38%' },
            { label: 'Catalog size', value: '12k SKUs' },
        ],
        problem:
            'Nova was running a slow monolithic Shopify theme and losing mobile sales. They needed a storefront that felt app-like on 4G, could scale to 12k SKUs with sub-second search, and gave the marketing team full control over the home page without engineering tickets.',
        solution:
            'Rebuilt the storefront on Next.js with edge SSR, Algolia search, and a custom cart drawer. Headless Shopify for inventory and Stripe + Razorpay for region-aware checkout. The marketing team now ships new landing pages and collections daily using Sanity CMS — no engineering required.',
        outcome:
            'Page-load times dropped from 4.1s to 0.8s. Mobile conversion rose 38% in the first quarter. Engineering tickets from the marketing team dropped to zero. The founder called it "the first time the website has felt like part of the brand, not a tax on it."',
        deliverables: [
            'Edge-rendered product catalog with ISR',
            'Custom cart drawer + one-page checkout',
            'Stripe + Razorpay split-checkout by region',
            'Algolia search with typo tolerance',
            'Sanity CMS for marketing pages',
            'Lighthouse 99 on every route in production',
        ],
    },
    {
        slug: 'lumen-ott',
        title: 'Lumen — OTT Streaming Platform',
        category: 'OTT & Streaming',
        year: '2026',
        client: 'Lumen Studios',
        summary:
            'A subscription video platform with adaptive HLS streaming, gated playback, multi-profile accounts, and a content management console.',
        cover: 'linear-gradient(135deg, #ff7c5c 0%, #7c5cff 100%)',
        accent: '#ff7c5c',
        monogram: 'Lm',
        tags: ['Next.js', 'Mux', 'Stripe Billing', 'AWS S3'],
        metrics: [
            { label: 'Active subs', value: '24k' },
            { label: 'Buffer-free rate', value: '99.6%' },
            { label: 'CMA', value: '< 1.2s' },
        ],
        problem:
            'Lumen needed to launch a paid streaming portal in 8 weeks with secure playback, multi-profile accounts, and a way for their content team to publish shows without filing engineering tickets for every upload.',
        solution:
            'Built a Next.js app with Mux for HLS streaming, signed token playback, and a custom admin console for content publishing. Stripe Billing manages subscriptions and webhooks. Originals land in S3, trigger an AWS MediaConvert job, and the ladder is pushed to CloudFront automatically.',
        outcome:
            'Launched on schedule with 24k subscribers in the first quarter and a 99.6% buffer-free playback rate across devices. The content team ships a new show in under 10 minutes — the same workflow used to take a full engineering day.',
        deliverables: [
            'Adaptive bitrate player (HLS / DASH) via Mux',
            'Signed-token gated playback',
            'Multi-profile accounts with watchlist sync',
            'Custom admin console for content publishing',
            'Stripe Billing with sub-tier webhooks',
            'S3 → MediaConvert → CloudFront pipeline',
        ],
    },
    {
        slug: 'helix-saas',
        title: 'Helix — B2B SaaS Dashboard',
        category: 'Web Application',
        year: '2026',
        client: 'Helix Analytics',
        summary:
            'A multi-tenant analytics dashboard with realtime charts, role-based access control, and a billing portal built on Next.js and Postgres.',
        cover: 'linear-gradient(135deg, #3de3c9 0%, #5a3ed8 100%)',
        accent: '#3de3c9',
        monogram: 'Hx',
        tags: ['Next.js', 'Postgres', 'Prisma', 'tRPC'],
        metrics: [
            { label: 'DAU', value: '6.4k' },
            { label: 'API p95', value: '120ms' },
            { label: 'Tenants', value: '180+' },
        ],
        problem:
            'Helix was stitching together dashboards in Retool and wanted a real product surface they could charge for — with proper tenancy, billing, and observability. Their first attempt with another agency had shipped something that did not scale past 10 tenants.',
        solution:
            'Multi-tenant Next.js dashboard with Prisma + Postgres, tRPC for typed APIs, role-based access, and Stripe-backed billing. Realtime charts stream from a lightweight WebSocket gateway we built on Node + Redis. Every tenant is fully isolated at the database level.',
        outcome:
            '180+ paying tenants onboarded in 6 months. API p95 latency of 120ms. Zero-downtime billing migrations. The Helix team calls it "the first time the infrastructure feels like a product, not a tax."',
        deliverables: [
            'Multi-tenant Next.js dashboard',
            'Prisma + Postgres with row-level isolation',
            'tRPC typed API surface',
            'Realtime charts over WebSocket gateway',
            'Stripe Billing + customer portal',
            'Role-based access control (5 roles)',
        ],
    },
    {
        slug: 'aurora-corporate',
        title: 'Aurora — Corporate Marketing Site',
        category: 'Marketing',
        year: '2026',
        client: 'Aurora Robotics',
        summary:
            'A blazing-fast corporate site with interactive product demos, GSAP scroll storytelling, and a CMS-driven newsroom.',
        cover: 'linear-gradient(135deg, #5a3ed8 0%, #3de3c9 100%)',
        accent: '#5a3ed8',
        monogram: 'Au',
        tags: ['Next.js', 'GSAP', 'Sanity CMS', 'Vercel'],
        metrics: [
            { label: 'Lighthouse', value: '99' },
            { label: 'Time to interactive', value: '0.9s' },
            { label: 'Bounce rate', value: '-41%' },
        ],
        problem:
            'Aurora needed a corporate site that could tell the story of their robotics platform and stay editable by the marketing team. Their old site was a WordPress theme that took 8 seconds to load and could not be updated without a developer.',
        solution:
            'Next.js with Sanity CMS, GSAP scroll storytelling, and edge-rendered product pages. Custom interactive demo viewers for their flagship robot — the demos load in 0.4s and can be embedded anywhere.',
        outcome:
            'Lighthouse score 99. Bounce rate down 41%. Time-to-interactive under 1s. The marketing team now ships a new product page every week — they have not filed an engineering ticket in three months.',
        deliverables: [
            'Edge-rendered product pages',
            'GSAP scroll storytelling',
            'Sanity CMS with live preview',
            'Custom interactive 3D demo viewers',
            'Multi-language support (EN, DE, JP)',
            'Lighthouse 99 on every route',
        ],
    },
    {
        slug: 'pixel-storefront',
        title: 'Pixel — Boutique Storefront',
        category: 'E-commerce',
        year: '2026',
        client: 'Pixel Living',
        summary:
            'A boutique home-goods storefront with a curated shopping experience, custom lookbook, and conversational checkout nudges.',
        cover: 'linear-gradient(135deg, #7c5cff 0%, #ff7c5c 100%)',
        accent: '#7c5cff',
        monogram: 'Px',
        tags: ['Next.js', 'Shopify', 'Algolia', 'Tailwind'],
        metrics: [
            { label: 'AOV', value: '+22%' },
            { label: 'Add-to-cart', value: '+19%' },
            { label: 'LCP', value: '1.1s' },
        ],
        problem:
            'Pixel wanted a storefront that felt like a magazine — with curated collections and rich storytelling — not a generic Shopify theme. Their existing site was fast enough but unmemorable, and add-to-cart rates were flat.',
        solution:
            'Custom Next.js storefront on headless Shopify, with a curated lookbook, rich product storytelling, and Algolia search. Conversational nudges during checkout recovered 14% of carts. The whole experience is mobile-first, and the cart drawer is a single click from anywhere in the catalog.',
        outcome:
            'AOV up 22%, add-to-cart up 19%, and a 1.1s LCP across the catalog. The Pixel team has shipped two new collections in the last month using the CMS — both went live in under a day.',
        deliverables: [
            'Headless Shopify storefront',
            'Curated lookbook + collection pages',
            'Algolia search with visual filters',
            'Cart-drawer checkout with recovery nudges',
            'Custom CMS for collections and editorial',
            'Mobile-first design across all routes',
        ],
    },
    {
        slug: 'quanta-portal',
        title: 'Quanta — Customer Portal',
        category: 'Web Application',
        year: '2026',
        client: 'Quanta Energy',
        summary:
            'A self-serve customer portal for a green-energy provider — usage dashboards, plan management, and Stripe-backed billing.',
        cover: 'linear-gradient(135deg, #3de3c9 0%, #7c5cff 100%)',
        accent: '#3de3c9',
        monogram: 'Qt',
        tags: ['Next.js', 'Stripe', 'Postgres', 'D3.js'],
        metrics: [
            { label: 'Support tickets', value: '-58%' },
            { label: 'CSAT', value: '4.8/5' },
            { label: 'Active users', value: '48k' },
        ],
        problem:
            'Quanta was fielding 2,000+ support tickets a month for things customers should be able to do themselves: view usage, change plans, and download invoices. Their legacy portal was a 2014 jQuery app that crashed on Safari.',
        solution:
            'Built a self-serve portal with realtime usage dashboards (D3.js), plan switching, invoice downloads, and Stripe-backed billing. Auth via magic links and passkeys. The new portal is fully accessible and works on every modern browser including Safari iOS.',
        outcome:
            'Support tickets down 58%, CSAT up to 4.8/5, and 48k active users within the first quarter. The Quanta support team has been able to redirect two full-time agents to higher-value work.',
        deliverables: [
            'Realtime usage dashboards (D3.js)',
            'Plan switching + prorated billing',
            'Invoice downloads (PDF generation)',
            'Stripe-backed billing portal',
            'Magic link + passkey auth',
            'WCAG 2.1 AA accessibility',
        ],
    },
]

export function getProject(slug) {
    return projects.find((p) => p.slug === slug)
}
