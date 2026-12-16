/** @type {import('next').NextConfig} */
const nextConfig = {
    distDir: process.env.NEXT_DIST_DIR || '.next',
    reactStrictMode: true,
    poweredByHeader: false,
    compress: true,
    trailingSlash: false,
    images: {
        formats: ['image/avif', 'image/webp'],
        minimumCacheTTL: 31536000,
    },
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
                    { key: 'X-DNS-Prefetch-Control', value: 'on' },
                ],
            },
            {
                source: '/clients/:path*',
                headers: [
                    { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
                ],
            },
            {
                source: '/logo.png',
                headers: [
                    { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
                ],
            },
        ]
    },
    async rewrites() {
        return [
            {
                source: '/sitemap.xml',
                destination: '/api/sitemap',
            },
            // Pretty local-SEO URLs: /website-development-in-ahmedabad → /areas/ahmedabad
            {
                source: '/website-development-in-:city',
                destination: '/areas/:city',
            },
        ]
    },
    async redirects() {
        return [
            { source: '/areas/:city', destination: '/website-development-in-:city', permanent: true },
            { source: '/hire-us', destination: '/contact', permanent: true },
            { source: '/hire-website-developer-gujarat', destination: '/website-development-gujarat', permanent: true },
            { source: '/website-developer-gujarat', destination: '/website-development-gujarat', permanent: true },
        ]
    },
}

module.exports = nextConfig
