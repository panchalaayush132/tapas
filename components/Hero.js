import dynamic from 'next/dynamic'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const HeroCanvas = dynamic(() => import('./HeroCanvas'), {
    ssr: false,
    loading: () => (
        <div
            className="absolute inset-0 pointer-events-none z-0"
            style={{ background: 'var(--bg)' }}
        />
    ),
})

export default function Hero() {
    const [load3D, setLoad3D] = useState(false)

    useEffect(() => {
        if (typeof window === 'undefined') return
        if ('requestIdleCallback' in window) {
            window.requestIdleCallback(() => setLoad3D(true))
        } else {
            const timer = setTimeout(() => setLoad3D(true), 1000)
            return () => clearTimeout(timer)
        }
    }, [])

    return (
        <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
            {load3D && <HeroCanvas />}

            <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] bg-accent/15 rounded-full filter blur-[100px] animate-glow pointer-events-none" />
            <div
                className="absolute bottom-[20%] right-[10%] w-[25vw] h-[25vw] bg-cyanGlow/10 rounded-full filter blur-[80px] animate-glow pointer-events-none"
                style={{ animationDelay: '-4s' }}
            />

            <div className="max-w-4xl mx-auto px-4 w-full relative z-10 text-center flex flex-col items-center">
                <div className="flex flex-col items-center">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[var(--card-border)] border border-[var(--card-border)] text-xs font-semibold text-accent mb-6 shadow-inner">
                        <span className="w-2 h-2 rounded-full bg-cyanGlow animate-pulse" />
                        <span>Next-Gen Web Architecture</span>
                    </div>

                    <h1 className="hero-title text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight text-[var(--text)] mb-6">
                        World-class websites.
                        <br />
                        <span className="text-gradient">Built for growth.</span>
                    </h1>

                    <p className="hero-lead text-base sm:text-lg md:text-xl text-muted max-w-2xl mb-10 leading-relaxed">
                        Tapas Devlabs is the leading website developer in Himatnagar, Gujarat. We design ultra-premium web experiences optimized for performance, security, and conversion.
                    </p>

                    <div className="hero-ctas flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
                        <Link
                            href="/contact"
                            className="btn-premium px-8 py-4 rounded-xl text-base w-full sm:w-auto text-center font-bold"
                        >
                            Start your project
                        </Link>
                        <Link
                            href="/services"
                            className="btn-outline px-8 py-4 rounded-xl text-base w-full sm:w-auto text-center font-semibold"
                        >
                            Explore services
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}
