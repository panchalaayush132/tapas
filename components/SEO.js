import Head from 'next/head'
import { useRouter } from 'next/router'

const DEFAULTS = {
    title: 'Tapas Devlabs — Premium Web Builders & Software Architects',
    description:
        'Tapas Devlabs designs and ships ultra-premium web applications, e-commerce, and OTT platforms on Next.js. Performance, security, and conversion — built in.',
    image: 'https://tapasdevlabs.com/logo.png',
    type: 'website',
}

export default function SEO({
    title,
    description = DEFAULTS.description,
    image = DEFAULTS.image,
    type = DEFAULTS.type,
    noindex = false,
    jsonLd,
}) {
    const router = useRouter()
    const url = `https://tapasdevlabs.com${router.asPath}`
    const finalTitle = title ? `${title} — Tapas Devlabs` : DEFAULTS.title

    return (
        <Head>
            <title>{finalTitle}</title>
            <meta name="description" content={description} />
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
