export const SITE_URL = 'https://tapasdevlabs.com'
export const SITE_NAME = 'Tapas Devlabs'

export function organizationSchema() {
    return {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/logo.png`,
            width: 1024,
            height: 1024,
        },
        image: `${SITE_URL}/api/og`,
        email: 'tapasdevlabs@gmail.com',
        telephone: '+917990386496',
        foundingDate: '2026',
        priceRange: '₹7,999 - ₹1,45,999',
        currenciesAccepted: 'INR, USD',
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Himatnagar',
            addressRegion: 'Gujarat',
            postalCode: '383001',
            addressCountry: 'IN',
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: 23.597965,
            longitude: 72.969818,
        },
        areaServed: [
            { '@type': 'City', name: 'Himatnagar' },
            { '@type': 'State', name: 'Gujarat' },
            { '@type': 'Country', name: 'India' },
        ],
        founder: [
            {
                '@type': 'Person',
                '@id': `${SITE_URL}/#aayushya-panchal`,
                name: 'Aayushya Panchal',
                jobTitle: 'Founder & Lead Engineer',
                url: 'https://github.com/panchalaayush132',
            },
            {
                '@type': 'Person',
                '@id': `${SITE_URL}/#janmey-pandya`,
                name: 'Janmey Pandya',
                jobTitle: 'Co-founder & Product Strategy',
            },
        ],
        knowsAbout: [
            'Next.js',
            'React',
            'Web Application Development',
            'B2B Web Portals',
            'Headless E-commerce',
            'OTT Video Streaming',
            'Core Web Vitals Optimization',
        ],
        sameAs: ['https://github.com/panchalaayush132/tapas'],
    }
}

export function websiteSchema() {
    return {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: 'en-IN',
        publisher: {
            '@id': `${SITE_URL}/#organization`,
        },
    }
}

export function breadcrumbSchema(items = []) {
    return {
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.name,
            item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
        })),
    }
}

export function buildOgUrl({ title, eyebrow } = {}) {
    const params = new URLSearchParams()
    if (title) params.set('title', title)
    if (eyebrow) params.set('eyebrow', eyebrow)
    const qs = params.toString()
    return `${SITE_URL}/api/og${qs ? `?${qs}` : ''}`
}
