import '../styles/globals.css'
import Head from 'next/head'
import { useState, useEffect } from 'react'
import Router from 'next/router'
import { Inter } from 'next/font/google'

import Layout from '../components/Layout'

const inter = Inter({
    subsets: ['latin'],
    weight: ['300', '400', '500', '600', '700', '800'],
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
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" type="image/png" href="/logo.png" />
            </Head>

            <div className={`${loading ? 'page page-transition' : 'page'} ${inter.className}`}>
                <div className={loading ? 'top-bar active' : 'top-bar'} aria-hidden />
                <Layout>
                    <Component {...pageProps} />
                </Layout>
            </div>
        </>
    )
}

export default MyApp
