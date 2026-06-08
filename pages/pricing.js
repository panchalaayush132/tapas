import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'

import Header from '../components/Header'
import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import SEO from '../components/SEO'
import { pricingFaqs } from '../data/faqs'

const tiers = [
    {
        id: 'informative',
        name: 'Informative',
        price: '₹19,999',
        desc: 'Single-page or high-conversion landing site.',
        features: [
            'Single-page layout',
            'Next.js static site generation',
            'Tailwind CSS & custom animation',
            'Sleek lead-capture form',
            'Basic SEO optimization',
        ],
        cta: 'Start a landing',
    },
    {
        id: 'dynamic',
        name: 'Dynamic',
        price: '₹49,999',
        desc: 'CMS-driven marketing or corporate web portal.',
        features: [
            'Multi-page architecture',
            'Headless CMS (Sanity / Strapi)',
            'GSAP animations & micro-interactions',
            'Dynamic blog or portfolio',
            'Advanced SEO config & analytics',
        ],
        cta: 'Plan a portal',
    },
    {
        id: 'ecommerce',
        name: 'E-commerce',
        price: '₹99,999',
        desc: 'Full-featured online store with payment integrations.',
        features: [
            'Custom catalog & shopping cart',
            'Stripe & Razorpay payment gateway',
            'Admin inventory management',
            'Automated order email templates',
            'Optimized one-page checkout',
        ],
        popular: true,
        cta: 'Launch a store',
    },
    {
        id: 'ott',
        name: 'OTT & Streaming',
        price: '₹1,99,999',
        desc: 'Custom video-on-demand or gated streaming portal.',
        features: [
            'Secure video playback engine',
            'Gated subscription tiers',
            'User dashboard & watchlist',
            'CDN media hosting architecture',
            'Nodemailer admin integrations',
        ],
        cta: 'Plan a platform',
    },
]

const compareRows = [
    { feature: 'Pages / routes', values: ['1', '5 - 10', '10 - 30', '20 - 60+'] },
    { feature: 'Custom design', values: ['✓', '✓', '✓', '✓'] },
    { feature: 'CMS integration', values: ['—', '✓', '✓', '✓'] },
    { feature: 'Product catalog', values: ['—', '—', '✓', '—'] },
    { feature: 'Video player & CDN', values: ['—', '—', '—', '✓'] },
    { feature: 'Payment gateway', values: ['—', '—', '✓', '✓ (sub.)'] },
    { feature: 'Admin dashboard', values: ['—', 'Optional', '✓', '✓'] },
    { feature: 'GSAP animations', values: ['Basic', 'Advanced', 'Advanced', 'Advanced'] },
    { feature: 'Headless CMS', values: ['—', '✓', '✓', '✓'] },
    { feature: 'Production deployment', values: ['✓', '✓', '✓', '✓'] },
    { feature: 'Post-launch support', values: ['30 days', '30 days', '30 days', '60 days'] },
    { feature: 'Lighthouse target', values: ['95+', '95+', '95+', '90+'] },
]

export default function Pricing() {
    const [openFaq, setOpenFaq] = useState(0)

    return (
        <div className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="Pricing"
                description="Transparent project packages and pricing details for landing pages, dynamic CMS portals, headless e-commerce, and custom OTT platforms by Tapas Devlabs."
                keywords={['web development pricing Himatnagar', 'website design cost Gujarat', 'freelance web developer rates']}
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="Pricing"
                    title="Transparent project packages"
                    description="We publish our starting prices so the conversation starts with fit, not affordability. Custom scopes are quoted on top of these baselines."
                >
                    <Link href="/contact" className="btn-premium px-6 py-3 rounded-xl text-sm font-bold">
                        Request a custom quote
                    </Link>
                    <a href="#compare" className="btn-outline px-6 py-3 rounded-xl text-sm font-semibold">
                        Compare packages
                    </a>
                </PageHero>

                <section className="section-pad relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[30vw] bg-accent/5 rounded-full filter blur-[120px] pointer-events-none" />
                    <div className="max-w-6xl mx-auto px-4 relative z-10">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {tiers.map((t) => (
                                <div
                                    key={t.id}
                                    className={`relative rounded-2xl p-6 md:p-7 flex flex-col border transition-all duration-300 ${
                                        t.popular
                                            ? 'bg-gradient-to-b from-accent/10 to-transparent border-accent shadow-[0_0_40px_rgba(124,92,255,0.18)] md:scale-[1.03] z-10'
                                            : 'glass-card hover:border-accent/30'
                                    }`}
                                >
                                    {t.popular && (
                                        <span className="absolute -top-3 right-5 bg-accent text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-md">
                                            Most Popular
                                        </span>
                                    )}
                                    <h3 className="text-lg font-bold text-[var(--text)] mb-2">{t.name}</h3>
                                    <p className="text-xs text-muted mb-5 leading-relaxed min-h-[36px]">{t.desc}</p>
                                    <div className="flex items-baseline gap-1 mb-5">
                                        <span className="text-3xl md:text-4xl font-black text-[var(--text)]">{t.price}</span>
                                        <span className="text-xs text-muted">/ project</span>
                                    </div>
                                    <div className="h-px w-full bg-[var(--card-border)] mb-5" />
                                    <ul className="space-y-3 mb-7">
                                        {t.features.map((f) => (
                                            <li key={f} className="flex items-start gap-2.5 text-xs text-[var(--text-soft)] leading-tight">
                                                <svg
                                                    className={`w-4 h-4 mt-0.5 shrink-0 ${t.popular ? 'text-accent' : 'text-cyanGlow'}`}
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth={2.5}
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                                <span>{f}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Link
                                        href={`/contact?tier=${t.id}`}
                                        className={`w-full py-3 rounded-xl text-xs font-bold text-center block transition-all ${
                                            t.popular
                                                ? 'btn-premium'
                                                : 'border border-[var(--card-border)] hover:border-cyanGlow text-[var(--text)] hover:bg-cyanGlow/5'
                                        }`}
                                    >
                                        {t.cta}
                                    </Link>
                                </div>
                            ))}
                        </div>

                        <p className="text-center text-xs text-muted mt-8 max-w-2xl mx-auto">
                            All prices are starting points. Custom architecture, third-party services, and ongoing retainers are quoted per-project.
                        </p>
                    </div>
                </section>

                <section id="compare" className="section-pad bg-[var(--bg-2)] border-y border-[var(--card-border)] scroll-mt-24">
                    <div className="max-w-6xl mx-auto px-4">
                        <SectionHeader eyebrow="Compare" title="What is in each package" />
                        <div className="glass-card rounded-2xl overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-[var(--card-border)]">
                                            <th className="text-left p-4 md:p-5 text-[11px] uppercase tracking-widest font-bold text-muted">Feature</th>
                                            {tiers.map((t) => (
                                                <th key={t.id} className="p-4 md:p-5 text-center">
                                                    <div className="text-[11px] uppercase tracking-widest font-bold text-[var(--text)]">{t.name}</div>
                                                    <div className="text-xs text-muted mt-1 font-mono">{t.price}</div>
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {compareRows.map((row, i) => (
                                            <tr
                                                key={row.feature}
                                                className={`border-b border-[var(--card-border)] last:border-0 ${
                                                    i % 2 === 0 ? 'bg-[var(--card-border)]/30' : ''
                                                }`}
                                            >
                                                <td className="p-4 md:p-5 text-sm font-semibold text-[var(--text-soft)]">{row.feature}</td>
                                                {row.values.map((v, j) => (
                                                    <td key={j} className="p-4 md:p-5 text-center text-sm text-muted font-mono">
                                                        {v}
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="section-pad">
                    <div className="max-w-3xl mx-auto px-4">
                        <SectionHeader eyebrow="FAQ" title="Pricing questions" />
                        <div className="space-y-3">
                            {pricingFaqs.map((f, i) => (
                                <button
                                    key={i}
                                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                                    className="w-full glass-card rounded-xl p-5 text-left"
                                >
                                    <div className="flex items-center justify-between gap-4">
                                        <h4 className="font-bold text-[var(--text)]">{f.q}</h4>
                                        <span
                                            className={`text-accent text-xl transition-transform ${
                                                openFaq === i ? 'rotate-45' : ''
                                            }`}
                                        >
                                            +
                                        </span>
                                    </div>
                                    <motion.div
                                        initial={false}
                                        animate={{ height: openFaq === i ? 'auto' : 0, opacity: openFaq === i ? 1 : 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="text-sm text-muted leading-relaxed mt-3">{f.a}</p>
                                    </motion.div>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="section-pad">
                    <div className="max-w-3xl mx-auto px-4 text-center">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--text)] tracking-tight">
                            Need something custom?
                        </h2>
                        <p className="text-muted mt-4">
                            Most of our best work falls between packages. Tell us what you are building and we will
                            scope a custom proposal.
                        </p>
                        <Link
                            href="/contact"
                            className="mt-8 inline-block btn-premium px-7 py-3.5 rounded-xl text-sm font-bold"
                        >
                            Request a custom quote
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
