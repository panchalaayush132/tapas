import '../styles/globals.css'
import Head from 'next/head'
import { useState, useEffect } from 'react'
import Router from 'next/router'
import { Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '600', '800'],
  display: 'swap',
})

function MyApp({ Component, pageProps }) {
    const [loading, setLoading] = useState(false)
    useEffect(() => {
        const start = () => setLoading(true)
        const end = () => setLoading(false)
        Router.events.on('routeChangeStart', start)
        Router.events.on('routeChangeComplete', end)
        Router.events.on('routeChangeError', end)
        return () => {
            Router.events.off('routeChangeStart', start)
            Router.events.off('routeChangeComplete', end)
            Router.events.off('routeChangeError', end)
        }
    }, [])

    return (
        <>
            <Head>
                <title>Tapas Devlabs — Premium Web Builders</title>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                
                {/* Search Engine Optimization (SEO) */}
                <meta name="description" content="Tapas Devlabs builds ultra-premium, high-performance web applications, custom e-commerce stores, and OTT streaming platforms using Next.js, React, and Tailwind CSS." />
                <meta name="keywords" content="Tapas Devlabs, web development agency, Next.js developer, React developer, custom software architecture, e-commerce builders, OTT platform developers, premium website creators, high-performance web" />
                <meta name="robots" content="index, follow" />
                <meta name="author" content="Tapas Devlabs" />

                {/* Open Graph / Facebook Social Previews */}
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://tapas-devlabs.com/" />
                <meta property="og:title" content="Tapas Devlabs — Premium Web Builders" />
                <meta property="og:description" content="We design and construct next-generation web applications, e-commerce storefronts, and subscription video portals optimized for speed, security, and growth." />
                <meta property="og:image" content="https://tapas-devlabs.com/logo.png" />

                {/* Twitter Social Previews */}
                <meta property="twitter:card" content="summary_large_image" />
                <meta property="twitter:url" content="https://tapas-devlabs.com/" />
                <meta property="twitter:title" content="Tapas Devlabs — Premium Web Builders" />
                <meta property="twitter:description" content="We design and construct next-generation web applications, e-commerce storefronts, and subscription video portals optimized for speed, security, and growth." />
                <meta property="twitter:image" content="https://tapas-devlabs.com/logo.png" />
                
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <div className={`${loading ? 'page page-transition' : 'page'} ${inter.className}`}>
                <div className={loading ? 'top-bar active' : 'top-bar'} aria-hidden />
                <div className="page-content">
                    <Component {...pageProps} />
                </div>
            </div>
        </>
    )
}

export default MyApp
