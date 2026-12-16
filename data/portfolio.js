export const projects = [
    {
        slug: 'amogh-supply',
        title: 'Amogh Supply',
        subtitle: 'Industrial Minerals & Export Portal',
        category: 'Corporate & B2B',
        year: '2026',
        client: 'Amogh Supply',
        location: 'Himatnagar, Gujarat',
        liveUrl: 'https://amoghsupply.com',
        logo: '/clients/amoghsupply.png',
        coverImage: '/images/amogh-case.jpg',
        coverAlt: 'Snow-white quartz mineral specimens beside a brushed aluminum laptop on travertine stone',
        summary:
            'B2B digital presence and product catalog for a Himatnagar-based industrial mineral processor and global exporter supplying quartz, feldspar, bauxite, bentonite, calcite, and laterite.',
        tags: ['Next.js', 'Tailwind CSS', 'Product Catalog', 'B2B Inquiry Flow'],
        specs: [
            { label: 'Client', value: 'Amogh Supply' },
            { label: 'Location', value: 'Himatnagar, IN' },
            { label: 'Sector', value: 'Industrial Minerals' },
            { label: 'Status', value: 'Live · 2026' },
        ],
        problem:
            'Amogh Supply processes and exports raw and graded industrial minerals — including snow white quartz, soda and potash feldspar, bauxite, sodium bentonite, limestone, calcite, and laterite — from Gujarat’s Sabarkantha mineral belt to ceramic, glass, and refractory buyers. They needed a credible, fast, mobile-ready web presence where international procurement teams could inspect mineral grades, processing capabilities, and port-dispatch logistics without friction.',
        solution:
            'We designed and engineered a clean, structured B2B web platform tailored to industrial buyers. Each mineral line is presented with clear chemical and physical grade framing, mesh and processing notes, and direct export inquiry routing built for desktop and mobile procurement workflows.',
        outcome:
            'Delivered a focused, high-contrast corporate catalog running live at amoghsupply.com — giving Amogh Supply a dependable digital storefront for domestic buyers and container export inquiries via Mundra and Kandla ports.',
        deliverables: [
            'Brand-aligned B2B catalog architecture',
            'Structured mineral specifications & grade overview',
            'Export & logistics capability presentation',
            'Responsive mobile-first layout for trade buyers',
            'Direct quote & sample inquiry routing',
            'Production SEO metadata & fast static delivery',
        ],
    },
]

export function getProject(slug) {
    return projects.find((p) => p.slug === slug)
}
