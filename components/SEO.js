import Head from 'next/head'
import { useRouter } from 'next/router'

const DEFAULTS = {
    title: 'Tapas Devlabs — Premium Web Builders & Software Architects',
    description:
        'Tapas Devlabs designs and ships ultra-premium web applications, e-commerce, and OTT platforms on Next.js. Performance, security, and conversion — built in.',
    image: 'https://tapasdevlabs.com/logo.png',
    type: 'website',
    keywords: [
        // Brand Keywords
        'Tapas Devlabs',
        'Tapas',
        'Tapas web development',
        'Tapas website builders',
        'Tapas software architects',

        // Local Himatnagar / Himmatnagar (and immediate surrounding towns in Sabarkantha/Aravalli/Mehsana/Gandhinagar regions)
        'website developer in Himatnagar',
        'website developer in Himmatnagar',
        'web developer Himatnagar',
        'web developer Himmatnagar',
        'website development Himatnagar',
        'web development agency Himatnagar',
        'software development company in Himatnagar',
        'Next.js developer Himatnagar',
        'React developer Himatnagar',
        'freelance web developer Himatnagar',
        'e-commerce builders Himatnagar',
        'web developer in Idar',
        'website development in Idar',
        'web developer in Modasa',
        'website development in Modasa',
        'web developer in Prantij',
        'website development in Prantij',
        'web developer in Talod',
        'website development in Talod',
        'web developer in Khedbrahma',
        'website developer in Vadali',
        'web developer in Bhiloda',
        'website development in Bayad',
        'web developer in Vijapur',
        'web developer in Visnagar',
        'website developer in Mansa',

        // Tier 2 & 3 Cities (Gujarat / Surrounding)
        'web developer Gandhinagar',
        'website development Gandhinagar',
        'software company Gandhinagar',
        'web developer Mehsana',
        'website development Mehsana',
        'web developer Palanpur',
        'website developer Palanpur',
        'web developer Patan',
        'website development Patan',
        'web developer Vadodara',
        'website development Vadodara',
        'software agency Vadodara',
        'web developer Surat',
        'website development Surat',
        'software development company Surat',
        'web developer Rajkot',
        'website development Rajkot',
        'web developer Jamnagar',
        'web developer Bhavnagar',
        'web developer Anand',
        'web developer Nadiad',

        // Tier 1 Cities (India)
        'web developer Ahmedabad',
        'website development Ahmedabad',
        'software company Ahmedabad',
        'Next.js developers Ahmedabad',
        'ecommerce developer Ahmedabad',
        'web developer Mumbai',
        'website development Mumbai',
        'software development agency Mumbai',
        'Next.js developer Mumbai',
        'web developer Pune',
        'website development Pune',
        'software company Pune',
        'web developer Delhi',
        'website development Delhi NCR',
        'software company Noida',
        'web developer Gurgaon',
        'web developer Bangalore',
        'website development Bangalore',
        'Next.js developer Bangalore',
        'software company Bangalore',
        'web developer Hyderabad',
        'website development Hyderabad',
        'Next.js developer Hyderabad',
        'web developer Chennai',
        'website development Chennai',
        'Next.js developer Chennai',
        'web developer Kolkata',
        'website development Kolkata',

        // Generic Core capabilities
        'custom software architecture',
        'OTT platform developers',
        'premium website creators',
        'high-performance web apps',
        'headless Shopify developer India',
        'Next.js commerce developer India'
    ]
}

export default function SEO({
    title,
    description = DEFAULTS.description,
    image = DEFAULTS.image,
    type = DEFAULTS.type,
    noindex = false,
    keywords = [],
    jsonLd,
}) {
    const router = useRouter()
    const url = `https://tapasdevlabs.com${router.asPath === '/' ? '' : router.asPath}`
    const finalTitle = title ? `${title} — Tapas Devlabs` : DEFAULTS.title

    // Merge page-specific keywords with defaults, removing duplicates
    const combinedKeywords = Array.from(new Set([...DEFAULTS.keywords, ...keywords]))

    return (
        <Head>
            <title>{finalTitle}</title>
            <meta name="description" content={description} />
            <meta name="keywords" content={combinedKeywords.join(', ')} />
            <meta name="author" content="Tapas Devlabs" />
            <link rel="canonical" href={url} />

            {noindex && <meta name="robots" content="noindex, nofollow" />}

            <meta property="og:title" content={finalTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            <meta property="og:url" content={url} />
            <meta property="og:type" content={type} />

            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:title" content={finalTitle} />
            <meta property="twitter:description" content={description} />
            <meta property="twitter:image" content={image} />

            {jsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            )}
        </Head>
    )
}
