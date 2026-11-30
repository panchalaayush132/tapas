import '../styles/globals.css'
import Head from 'next/head'
import { useState, useEffect } from 'react'
import Router from 'next/router'
import localFont from 'next/font/local'

import Layout from '../components/Layout'

const archivo = localFont({
    src: '../styles/fonts/archivo-latin.woff2',
    weight: '100 900',
    variable: '--font-display',
    display: 'swap',
})

const inter = localFont({
    src: '../styles/fonts/inter-latin.woff2',
    weight: '100 900',
    variable: '--font-sans',
    display: 'swap',
})

const jetbrainsMono = localFont({
    src: '../styles/fonts/jetbrains-mono-latin.woff2',
    weight: '100 800',
    variable: '--font-mono',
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

            <div
                className={`${loading ? 'page page-transition' : 'page'} ${archivo.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans`}
            >
                <div className={loading ? 'top-bar active' : 'top-bar'} aria-hidden />
                <Layout>
                    <Component {...pageProps} />
                </Layout>
            </div>
        </>
    )
}

export default MyApp
