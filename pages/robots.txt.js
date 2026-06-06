const robots = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: https://tapasdevlabs.com/sitemap.xml`

export async function getServerSideProps({ res }) {
    res.setHeader('Content-Type', 'text/plain')
    res.write(robots)
    res.end()
    return { props: {} }
}

export default function Robots() {
    return null
}
