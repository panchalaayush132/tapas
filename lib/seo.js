import { gujaratCities } from '../data/gujarat'

export const SITE_URL = 'https://tapasdevlabs.com'
export const SITE_NAME = 'Tapas Devlabs'

export const serviceCatalog = [
    {
        id: 'web-apps',
        name: 'Custom Web Applications & Portals',
        serviceType: 'Web Application Development',
        price: '7999',
        anchor: 'web-apps',
    },
    {
        id: 'ecommerce',
        name: 'E-commerce Storefronts',
        serviceType: 'E-commerce Development',
        price: '47999',
        anchor: 'ecommerce',
    },
    {
        id: 'ott',
        name: 'OTT & Streaming Media',
        serviceType: 'OTT Platform Development',
        price: '145999',
        anchor: 'ott',
    },
]

export function organizationSchema() {
    return {
        '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: 'Tapas Devlabs — Website Development Company in Gujarat',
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
        priceRange: '₹₹',
        currenciesAccepted: 'INR, USD',
        contactPoint: [
            {
                '@type': 'ContactPoint',
                telephone: '+917990386496',
                email: 'tapasdevlabs@gmail.com',
                contactType: 'sales',
                areaServed: 'IN-GJ',
                availableLanguage: ['English', 'Gujarati', 'Hindi'],
            },
        ],
        openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '20:00',
        },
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
            { '@type': 'City', name: 'Ahmedabad' },
            { '@type': 'City', name: 'Surat' },
            { '@type': 'City', name: 'Vadodara' },
            { '@type': 'City', name: 'Rajkot' },
            { '@type': 'City', name: 'Gandhinagar' },
            { '@type': 'City', name: 'Morbi' },
            { '@type': 'City', name: 'Bhavnagar' },
            { '@type': 'City', name: 'Jamnagar' },
            { '@type': 'City', name: 'Anand' },
            { '@type': 'City', name: 'Bharuch' },
            { '@type': 'City', name: 'Vapi' },
            { '@type': 'City', name: 'Mehsana' },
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
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Himatnagar',
                    addressRegion: 'Gujarat',
                    addressCountry: 'IN',
                },
            },
            {
                '@type': 'Person',
                '@id': `${SITE_URL}/#janmey-pandya`,
                name: 'Janmey Pandya',
                jobTitle: 'Co-founder & Product Strategy',
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Himatnagar',
                    addressRegion: 'Gujarat',
                    addressCountry: 'IN',
                },
            },
        ],
        knowsAbout: [
            'Next.js',
            'React',
            'Web Application Development',
            'Website Development in Gujarat',
            'B2B Web Portals',
            'Headless E-commerce',
            'OTT Video Streaming',
            'Core Web Vitals Optimization',
            'Local SEO Gujarat',
            'Ceramic Industry Websites Morbi',
            'Textile Website Surat',
            'Chemical Industry B2B Portal Ankleshwar',
        ],
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Website Development Services in Gujarat',
            itemListElement: serviceCatalog.map((s) => ({
                '@type': 'Offer',
                itemOffered: {
                    '@type': 'Service',
                    '@id': `${SITE_URL}/services#${s.anchor}`,
                    name: s.name,
                    serviceType: s.serviceType,
                    provider: { '@id': `${SITE_URL}/#organization` },
                    areaServed: 'IN-GJ',
                },
                priceCurrency: 'INR',
                price: s.price,
                url: `${SITE_URL}/services#${s.anchor}`,
            })),
        },
        sameAs: ['https://github.com/panchalaayush132/tapas'],
    }
}

/** LocalBusiness schema scoped to a single city landing page. */
export function cityLocalBusinessSchema(city) {
    return {
        '@type': ['LocalBusiness', 'ProfessionalService'],
        '@id': `${SITE_URL}/website-development-in-${city.slug}/#localbusiness`,
        name: `${SITE_NAME} — Website Development in ${city.name}`,
        url: `${SITE_URL}/website-development-in-${city.slug}`,
        telephone: '+917990386496',
        email: 'tapasdevlabs@gmail.com',
        priceRange: '₹7,999 onwards',
        image: `${SITE_URL}/api/og?title=${encodeURIComponent(`Website Development in ${city.name}`)}&eyebrow=${encodeURIComponent(`Tapas Devlabs · ${city.region}, Gujarat`)}`,
        address: {
            '@type': 'PostalAddress',
            addressLocality: city.name,
            addressRegion: 'Gujarat',
            postalCode: '383001',
            addressCountry: 'IN',
        },
        areaServed: {
            '@type': 'City',
            name: city.name,
            containedInPlace: { '@type': 'State', name: 'Gujarat' },
        },
        parentOrganization: { '@id': `${SITE_URL}/#organization` },
        openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '20:00',
        },
    }
}

export function websiteSchema() {
    return {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        alternateName: 'Website Development Company in Himatnagar, Gujarat',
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

export function faqSchema(faqs = []) {
    return {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    }
}

export function serviceSchema() {
    return {
        '@type': 'ItemList',
        name: 'Tapas Devlabs Engineering Services — Gujarat',
        itemListElement: serviceCatalog.map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
                '@type': 'Service',
                name: s.name,
                serviceType: s.serviceType,
                url: `${SITE_URL}/services#${s.anchor}`,
                provider: { '@id': `${SITE_URL}/#organization` },
                areaServed: 'IN-GJ',
                offers: {
                    '@type': 'Offer',
                    priceCurrency: 'INR',
                    price: s.price,
                },
            },
        })),
    }
}

export function gujaratCitiesItemListSchema() {
    return {
        '@type': 'ItemList',
        name: 'Website Development Services Across Gujarat',
        url: `${SITE_URL}/website-development-gujarat`,
        itemListElement: gujaratCities.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: `Website Development in ${c.name}`,
            url: `${SITE_URL}/website-development-in-${c.slug}`,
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
