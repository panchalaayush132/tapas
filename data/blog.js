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
]

export function getPost(slug) {
    return posts.find((p) => p.slug === slug)
}
