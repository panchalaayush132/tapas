import Link from 'next/link'
import { ArrowLeft } from '@phosphor-icons/react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SEO from '../components/SEO'

export default function NotFound() {
    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO title="Page not found" noindex />
            <Header />

            <main className="flex-grow flex items-center pt-24 pb-16">
                <div className="max-w-6xl mx-auto px-5 sm:px-6 w-full">
                    <div className="max-w-xl">
                        <div className="eyebrow mb-4">Error 404</div>
                        <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-[var(--text)]">
                            Page not found
                        </h1>
                        <p className="text-muted text-base mt-4 leading-relaxed">
                            The page you requested has moved or does not exist.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link href="/" className="btn-primary px-5 py-2.5 rounded-md text-sm">
                                <ArrowLeft size={15} weight="regular" aria-hidden="true" />
                                <span>Back to home</span>
                            </Link>
                            <Link href="/portfolio" className="btn-secondary px-5 py-2.5 rounded-md text-sm">
                                <span>View work</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
