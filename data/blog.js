export const posts = [
    {
        slug: 'core-web-vitals-2025',
        title: 'Core Web Vitals in 2025: What Actually Moves the Needle',
        excerpt:
            'LCP, INP, CLS — and the engineering patterns we use to keep every one of them in the green on real-user devices.',
        category: 'Performance',
        author: 'Aayushya Panchal',
        date: '2026-05-14',
        cover: 'linear-gradient(135deg, #7c5cff 0%, #3de3c9 100%)',
        readingMinutes: 6,
        tags: ['Performance', 'Next.js', 'CWV'],
        body: [
            {
                type: 'p',
                text: "Most performance blogs treat Core Web Vitals like a checklist. In production they are a moving target — shaped by the device, the network, and the user's intent. Here's how we approach them at Tapas Devlabs.",
            },
            {
                type: 'h2',
                text: 'Largest Contentful Paint is a content problem',
            },
            {
                type: 'p',
                text: 'LCP is not about how fast your bundle is — it is about how fast the largest visible element on the fold is delivered. The fastest path to a good LCP is to ship the LCP image as a static, preloaded asset and render the rest of the page around it. Hero images go to the CDN, are preloaded, and the layout above the fold never waits on JS.',
            },
            {
                type: 'h2',
                text: 'INP replaced FID — and the bar moved',
            },
            {
                type: 'p',
                text: 'Interaction to Next Paint measures the latency between a user input and the next paint after the handler runs. The fix is not "use less JS" — it is to keep the main thread free during input. We use React 19 transitions for non-urgent updates and run heavy work in a Worker whenever we can.',
            },
            {
                type: 'h2',
                text: 'CLS is a layout problem you can prevent',
            },
            {
                type: 'p',
                text: 'Reserve space for everything that is not yet rendered: images with width/height, embeds with aspect-ratio, fonts with size-adjust or a fallback metric override. Then audit on real-user data, not just Lighthouse.',
            },
            {
                type: 'h2',
                text: 'What we measure on every deploy',
            },
            {
                type: 'ul',
                items: [
                    'Real-user CWV via Vercel Speed Insights and CrUX',
                    'Per-route 75th percentile over the last 24h',
                    'Alerts when any route regresses by more than 5%',
                    'A weekly perf review with the engineering team',
                ],
            },
        ],
    },
    {
        slug: 'headless-commerce-architecture',
        title: 'Headless Commerce: When It Wins, When It Loses',
        excerpt:
            'Headless is not a default — it is a tradeoff. Here is the framework we use to decide whether your store should go headless.',
        category: 'E-commerce',
        author: 'Janmey Pandya',
        date: '2026-04-22',
        cover: 'linear-gradient(135deg, #ff7c5c 0%, #7c5cff 100%)',
        readingMinutes: 8,
        tags: ['E-commerce', 'Architecture', 'Shopify'],
        body: [
            {
                type: 'p',
                text: 'A headless storefront trades simplicity for control. If you do not need the control, you are paying a complexity tax. Here is the rubric we walk clients through.',
            },
            {
                type: 'h2',
                text: 'When headless wins',
            },
            {
                type: 'ul',
                items: [
                    'You need a custom checkout, cart, or PDP experience',
                    'Your content and commerce live in different worlds (editorial + catalog)',
                    'You ship marketing pages weekly and need them to be fast on day one',
                    'You have 10k+ SKUs and need search/filtering at sub-second',
                ],
            },
            {
                type: 'h2',
                text: 'When it loses',
            },
            {
                type: 'p',
                text: 'If you have a few hundred SKUs, a small team, and your storefront does not need to be different from a great theme — use the theme. The maintenance cost of headless is real and the wins are not free.',
            },
            {
                type: 'h2',
                text: 'Our default architecture',
            },
            {
                type: 'p',
                text: 'When we go headless, we use Next.js on the front, Shopify (or Medusa) for commerce, Algolia for search, and Stripe or Razorpay for region-aware checkout. Edge SSR for catalog and ISR for content.',
            },
        ],
    },
    {
        slug: 'streaming-architecture-ott',
        title: 'Building an OTT Platform That Won’t Buffer',
        excerpt:
            'Adaptive bitrate, signed playback, and the storage/transcode pipeline we run for clients launching subscription video products.',
        category: 'OTT',
        author: 'Aayushya Panchal',
        date: '2026-04-02',
        cover: 'linear-gradient(135deg, #3de3c9 0%, #5a3ed8 100%)',
        readingMinutes: 7,
        tags: ['OTT', 'Streaming', 'AWS'],
        body: [
            {
                type: 'p',
                text: 'Streaming is solved at the protocol level — the hard part is everything around it: the pipeline that gets the video into the CDN, the auth that gates playback, and the user experience on the device.',
            },
            {
                type: 'h2',
                text: 'The ingest pipeline',
            },
            {
                type: 'p',
                text: 'Original masters land in S3, trigger an AWS MediaConvert job, and produce a multi-bitrate HLS ladder. The ladder is pushed to CloudFront, and a webhook updates the catalog in the database.',
            },
            {
                type: 'h2',
                text: 'Gating playback',
            },
            {
                type: 'p',
                text: 'We never expose CDN URLs directly. Every playback URL is signed with a short-lived token issued by the API after the user passes an entitlement check. Tokens are bound to the user and the asset.',
            },
            {
                type: 'h2',
                text: 'Player choice',
            },
            {
                type: 'p',
                text: 'Mux Player on the web, AVPlayer/ExoPlayer on native. We do not roll our own player — the cost of getting captioning, DRM, and adaptive switching right is too high.',
            },
        ],
    },
    {
        slug: 'design-systems-that-scale',
        title: 'Design Systems That Survive the Second Product',
        excerpt:
            'How to build a design system that does not collapse the moment a new product joins the family.',
        category: 'Design',
        author: 'Janmey Pandya',
        date: '2026-03-18',
        cover: 'linear-gradient(135deg, #5a3ed8 0%, #3de3c9 100%)',
        readingMinutes: 5,
        tags: ['Design', 'Systems', 'UI'],
        body: [
            {
                type: 'p',
                text: 'Most design systems die quietly. They are born from a single product, optimized for that product, and reworked — not extended — every time a new one joins. The ones that survive share three traits.',
            },
            {
                type: 'h2',
                text: 'Tokens, not components, are the foundation',
            },
            {
                type: 'p',
                text: 'If the system is a list of components, the second product breaks it. If the system is a set of design tokens (color, spacing, type, motion) that components consume, the second product extends the tokens, not the components.',
            },
            {
                type: 'h2',
                text: 'Document the why, not just the what',
            },
            {
                type: 'p',
                text: 'Every component ships with a usage guide, a do/dont list, and the principle it was built to support. Without the principle, the component gets copy-pasted into places it should not go.',
            },
            {
                type: 'h2',
                text: 'A maintainer, not a committee',
            },
            {
                type: 'p',
                text: 'One team owns the system. Anyone can propose a change, but ownership is small and accountable. Otherwise the system becomes a museum.',
            },
        ],
    },
    {
        slug: 'why-we-pick-nextjs',
        title: 'Why We Pick Next.js for Almost Every Project',
        excerpt:
            'A pragmatic case for Next.js as our default web framework — and the rare cases where we use something else.',
        category: 'Engineering',
        author: 'Aayushya Panchal',
        date: '2026-02-26',
        cover: 'linear-gradient(135deg, #7c5cff 0%, #ff7c5c 100%)',
        readingMinutes: 4,
        tags: ['Next.js', 'React', 'Architecture'],
        body: [
            {
                type: 'p',
                text: 'We have used Next.js on every client project for the last three years. It is not because it is fashionable — it is because the defaults are right.',
            },
            {
                type: 'h2',
                text: 'Routing, server, edge — one mental model',
            },
            {
                type: 'p',
                text: 'The App Router unifies SSR, ISR, and client rendering behind a single component tree. We think about routes and data fetching the same way regardless of where the page is rendered.',
            },
            {
                type: 'h2',
                text: 'Vercel is a force multiplier',
            },
            {
                type: 'p',
                text: 'Deploy is `git push`. Previews are per-branch. Edge functions are first-class. The team is shipping features instead of configuring infrastructure.',
            },
            {
                type: 'h2',
                text: 'When we pick something else',
            },
            {
                type: 'p',
                text: 'Highly bespoke marketing sites with no app surface sometimes go on Astro for static-first perf. Realtime-first products (whiteboards, multiplayer) sometimes go on a custom Node + WebSocket stack. Everything else is Next.js.',
            },
        ],
    },
    {
        slug: 'pricing-transparency',
        title: 'Why We Publish Our Pricing',
        excerpt:
            'Most agencies hide pricing. We publish it. Here is the reasoning, the tradeoffs, and what is not on the page.',
        category: 'Studio',
        author: 'Janmey Pandya',
        date: '2026-02-08',
        cover: 'linear-gradient(135deg, #3de3c9 0%, #7c5cff 100%)',
        readingMinutes: 3,
        tags: ['Studio', 'Pricing', 'Process'],
        body: [
            {
                type: 'p',
                text: 'We publish starting prices on our pricing page. This is unusual for an agency. Here is why we do it.',
            },
            {
                type: 'h2',
                text: 'It filters for fit',
            },
            {
                type: 'p',
                text: 'Most of our best clients came in already knowing our pricing. They were not shopping — they had decided that we were the right fit and were checking the investment. The conversations we have are better for it.',
            },
            {
                type: 'h2',
                text: 'It is honest about what we are',
            },
            {
                type: 'p',
                text: 'A starting price with a clear "and up" is more honest than a "contact us for a quote" page. We are a premium studio. Pretending otherwise wastes everyone’s time.',
            },
            {
                type: 'h2',
                text: 'What is not on the page',
            },
            {
                type: 'p',
                text: 'Custom architecture, ongoing retainers, and team extensions are scoped per-project. The price page is the menu, not the bill.',
            },
        ],
    },
]

export function getPost(slug) {
    return posts.find((p) => p.slug === slug)
}
