import '../styles/globals.css'
import Head from 'next/head'
import { useState, useEffect } from 'react'
import Router from 'next/router'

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
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&display=swap" rel="stylesheet" />
            </Head>
            <div className={loading ? 'page page-transition' : 'page'}>
                <div className={loading ? 'top-bar active' : 'top-bar'} aria-hidden />
                <div className="page-content">
                    <Component {...pageProps} />
                </div>
            </div>
        </>
    )
}

export default MyApp
