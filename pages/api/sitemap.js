import { projects } from '../../data/portfolio'
import { posts } from '../../data/blog'
import { gujaratCities, cityPath } from '../../data/gujarat'
import { SITE_URL } from '../../lib/seo'

function escapeXml(str = '') {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;')
}

function urlEntry({ path, lastmod, changefreq, priority, image }) {
    const loc = path === '/' ? SITE_URL : `${SITE_URL}${path}`
    const imageBlock = image
        ? `<image:image><image:loc>${escapeXml(image.loc)}</image:loc><image:title>${escapeXml(image.title)}</image:title></image:image>`
        : ''
    return `<url><loc>${escapeXml(loc)}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority>${imageBlock}</url>`
}

export default function handler(req, res) {
    try {
        const siteLastMod = '2026-12-01T00:00:00.000Z'

        const staticPages = [
            {
                path: '/',
                lastmod: siteLastMod,
                changefreq: 'weekly',
                priority: '1.0',
                image: { loc: `${SITE_URL}/api/og`, title: 'Tapas Devlabs' },
            },
            { path: '/portfolio', lastmod: siteLastMod, changefreq: 'weekly', priority: '0.9' },
            { path: '/services', lastmod: siteLastMod, changefreq: 'monthly', priority: '0.9' },
            { path: '/pricing', lastmod: siteLastMod, changefreq: 'monthly', priority: '0.9' },
            { path: '/about', lastmod: siteLastMod, changefreq: 'monthly', priority: '0.7' },
            { path: '/blog', lastmod: siteLastMod, changefreq: 'weekly', priority: '0.8' },
            { path: '/faq', lastmod: siteLastMod, changefreq: 'monthly', priority: '0.6' },
            { path: '/contact', lastmod: siteLastMod, changefreq: 'yearly', priority: '0.7' },
            { path: '/privacy', lastmod: siteLastMod, changefreq: 'yearly', priority: '0.3' },
            { path: '/terms', lastmod: siteLastMod, changefreq: 'yearly', priority: '0.3' },
            { path: '/website-development-gujarat', lastmod: siteLastMod, changefreq: 'weekly', priority: '0.95' },
        ]

        const cityUrls = gujaratCities.map((c) =>
            urlEntry({
                path: cityPath(c.slug),
                lastmod: siteLastMod,
                changefreq: 'monthly',
                priority: c.slug === 'himmatnagar' ? '0.9' : '0.85',
                image: {
                    loc: `${SITE_URL}/api/og?title=${encodeURIComponent(`Website Development in ${c.name}`)}&eyebrow=${encodeURIComponent(`Tapas Devlabs · ${c.region}, Gujarat`)}`,
                    title: `Website Development in ${c.name}, Gujarat — Tapas Devlabs`,
                },
            })
        )

        const projectUrls = projects.map((p) =>
            urlEntry({
                path: `/portfolio/${p.slug}`,
                lastmod: siteLastMod,
                changefreq: 'monthly',
                priority: '0.85',
                image: p.coverImage
                    ? { loc: `${SITE_URL}${p.coverImage}`, title: `${p.title} — ${p.subtitle}` }
                    : p.logo
                      ? { loc: `${SITE_URL}${p.logo}`, title: `${p.title} — ${p.subtitle}` }
                      : undefined,
            })
        )

        const postUrls = posts.map((p) =>
            urlEntry({
                path: `/blog/${p.slug}`,
                lastmod: new Date(p.date).toISOString(),
                changefreq: 'monthly',
                priority: '0.7',
            })
        )

        const urls = [...staticPages.map(urlEntry), ...cityUrls, ...projectUrls, ...postUrls]

        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>`

        res.setHeader('Content-Type', 'application/xml; charset=utf-8')
        res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=43200')
        res.status(200).send(sitemap)
    } catch (err) {
        console.error('Error generating sitemap:', err)
        res.status(500).json({ error: 'Failed to generate sitemap' })
    }
}
