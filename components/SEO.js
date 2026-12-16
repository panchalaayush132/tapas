import Head from 'next/head'
import { useRouter } from 'next/router'
import { SITE_NAME, SITE_URL, buildOgUrl } from '../lib/seo'

const DEFAULTS = {
    title: 'Website Development Company in Gujarat — Tapas Devlabs, Himatnagar',
    description:
        'Tapas Devlabs builds fast, SEO-ready websites for Gujarat businesses — B2B portals, e-commerce stores & Next.js web apps from ₹7,999. Based in Himatnagar, serving Ahmedabad, Surat, Vadodara, Rajkot & all Gujarat. Reply within 24 hours on WhatsApp.',
    type: 'website',
    keywords: [
        'Tapas Devlabs',
        'website development company in Gujarat',
        'website developer Himatnagar',
        'web development Ahmedabad',
        'website development Surat',
        'web developer Vadodara',
        'website development Rajkot',
        'Next.js studio Gujarat',
        'custom web applications India',
        'B2B website development Gujarat',
        'e-commerce website development India',
        'best website developer in Gujarat',
        'website cost in Gujarat',
        'low cost website development Gujarat',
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
    // If the caller already wrote a full SEO title, don't append the brand twice.
    const finalTitle = !title
        ? DEFAULTS.title
        : title.includes(SITE_NAME)
          ? title
          : `${title} — ${SITE_NAME}`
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
            <meta name="geo.region" content="IN-GJ" />
            <meta name="geo.placename" content="Himatnagar, Gujarat, India" />
            <meta name="geo.position" content="23.597965;72.969818" />
            <meta name="ICBM" content="23.597965, 72.969818" />
            <meta name="content-language" content="en-IN" />
            <meta name="rating" content="general" />
            <meta name="revisit-after" content="3 days" />
            <link rel="canonical" href={canonical} />
            <link rel="alternate" hrefLang="en-IN" href={canonical} />
            <link rel="alternate" hrefLang="x-default" href={canonical} />
            <link rel="alternate" hrefLang="en" href={canonical} />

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
            <meta property="og:locale:alternate" content="gu_IN" />
            <meta property="og:locale:alternate" content="hi_IN" />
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
