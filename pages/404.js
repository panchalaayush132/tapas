import Link from 'next/link'
import { motion } from 'framer-motion'

import Header from '../components/Header'
import Footer from '../components/Footer'
import SEO from '../components/SEO'

export default function NotFound() {
    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO title="Page not found" noindex />
            <Header />

            <main className="flex-grow flex items-center justify-center pt-32 pb-16 relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[40vw] bg-accent/10 rounded-full filter blur-[120px] pointer-events-none" />

                <div className="max-w-2xl mx-auto px-4 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="text-[10rem] md:text-[16rem] font-black leading-none text-gradient opacity-50 select-none">
                            404
                        </div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-[var(--text)] -mt-6">
                            Page not found
                        </h1>
                        <p className="text-muted text-sm md:text-base mt-3 max-w-md mx-auto">
                            The page you are looking for has moved, been renamed, or never existed.
                        </p>

                        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                            <Link href="/" className="btn-premium px-7 py-3.5 rounded-xl text-sm font-bold w-full sm:w-auto">
                                Back to home
                            </Link>
                            <Link href="/contact" className="btn-outline px-7 py-3.5 rounded-xl text-sm font-semibold w-full sm:w-auto">
                                Contact us
                            </Link>
                        </div>

                        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                            {[
                                { href: '/services', label: 'Services' },
                                { href: '/portfolio', label: 'Work' },
                                { href: '/pricing', label: 'Pricing' },
                                { href: '/blog', label: 'Insights' },
                                { href: '/about', label: 'About' },
                                { href: '/faq', label: 'FAQ' },
                            ].map((l) => (
                                <Link
                                    key={l.href}
                                    href={l.href}
                                    className="glass-card rounded-xl py-3 px-4 hover:border-accent/40 hover:text-accent transition-colors"
                                >
                                    {l.label}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
