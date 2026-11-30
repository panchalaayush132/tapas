import Head from 'next/head'
import { useRouter } from 'next/router'
import { SITE_NAME, SITE_URL, buildOgUrl } from '../lib/seo'

const DEFAULTS = {
    title: 'Tapas Devlabs — Web Engineering & Product Studio',
    description:
        'Tapas Devlabs is a two-founder web engineering studio in Himatnagar, Gujarat building fast B2B portals, storefronts, and custom Next.js web applications.',
    type: 'website',
    keywords: [
        'Tapas Devlabs',
        'web development Himatnagar',
        'Next.js studio Gujarat',
        'custom web applications India',
        'B2B website development',
        'e-commerce website development India',
    ],
}

export default function SEO({
    title,
    description = DEFAULTS.description,
    image,
    imageAlt,
    ogEyebrow,
    type = DEFAULTS.type,
    noindex = false,
    keywords = [],
    article,
    jsonLd,
}) {
    const router = useRouter()
    const cleanPath = (router.asPath || '/').split('?')[0].split('#')[0]
    const canonical = `${SITE_URL}${cleanPath === '/' ? '' : cleanPath}`
    const finalTitle = title ? `${title} — ${SITE_NAME}` : DEFAULTS.title
    const combinedKeywords = Array.from(new Set([...DEFAULTS.keywords, ...keywords]))

    const resolvedImage =
        image ||
        buildOgUrl({
            title: title || 'Quietly engineered websites built for real businesses.',
            eyebrow: ogEyebrow || 'Tapas Devlabs · Himatnagar, Gujarat',
        })
    const resolvedImageAlt = imageAlt || finalTitle

    const structuredPayload = jsonLd
        ? Array.isArray(jsonLd)
            ? { '@context': 'https://schema.org', '@graph': jsonLd }
            : jsonLd
        : null

    return (
        <Head>
            <title>{finalTitle}</title>
            <meta name="description" content={description} />
            <meta name="keywords" content={combinedKeywords.join(', ')} />
            <meta name="author" content={SITE_NAME} />
            <link rel="canonical" href={canonical} />

            <meta
                name="robots"
                content={
                    noindex
                        ? 'noindex, nofollow'
                        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
                }
            />

            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:locale" content="en_IN" />
            <meta property="og:title" content={finalTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={canonical} />
            <meta property="og:type" content={type} />
            <meta property="og:image" content={resolvedImage} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:image:alt" content={resolvedImageAlt} />

            {type === 'article' && article?.publishedTime && (
                <meta property="article:published_time" content={article.publishedTime} />
            )}
            {type === 'article' && article?.modifiedTime && (
                <meta property="article:modified_time" content={article.modifiedTime} />
            )}
            {type === 'article' && article?.author && (
                <meta property="article:author" content={article.author} />
            )}
            {type === 'article' && article?.section && (
                <meta property="article:section" content={article.section} />
            )}

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={finalTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={resolvedImage} />
            <meta name="twitter:image:alt" content={resolvedImageAlt} />

            {structuredPayload && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredPayload) }}
                />
            )}
        </Head>
    )
}
