const siteUrl = 'https://tapasdevlabs.com'

const staticPages = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/services', changefreq: 'monthly', priority: '0.9' },
    { path: '/portfolio', changefreq: 'weekly', priority: '0.9' },
    { path: '/pricing', changefreq: 'monthly', priority: '0.9' },
    { path: '/about', changefreq: 'monthly', priority: '0.7' },
    { path: '/blog', changefreq: 'weekly', priority: '0.8' },
    { path: '/contact', changefreq: 'yearly', priority: '0.6' },
    { path: '/faq', changefreq: 'monthly', priority: '0.5' },
    { path: '/privacy', changefreq: 'yearly', priority: '0.3' },
    { path: '/terms', changefreq: 'yearly', priority: '0.3' },
]

function urlEntry(path, lastmod, changefreq, priority) {
    return `<url><loc>${siteUrl}${path}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`
}

export async function getServerSideProps({ res }) {
    const { projects } = await import('../data/portfolio')
    const { posts } = await import('../data/blog')
    const now = new Date().toISOString()

    const urls = [
        ...staticPages.map((p) => urlEntry(p.path, now, p.changefreq, p.priority)),
        ...projects.map((p) => urlEntry(`/portfolio/${p.slug}`, now, 'monthly', '0.7')),
        ...posts.map((p) =>
            urlEntry(`/blog/${p.slug}`, new Date(p.date).toISOString(), 'monthly', '0.6')
        ),
    ]

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`

    res.setHeader('Content-Type', 'application/xml')
    res.write(sitemap)
    res.end()
    return { props: {} }
}

export default function Sitemap() {
    return null
}
