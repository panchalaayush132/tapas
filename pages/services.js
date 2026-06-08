import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'

import Header from '../components/Header'
import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import MagneticButton from '../components/MagneticButton'
import SEO from '../components/SEO'

const services = [
    {
        id: 'web-apps',
        title: 'Custom Web Applications',
        tagline: 'Tailored solutions for your digital product ideas.',
        short:
            'High-performance single-page and multi-page web applications, built end-to-end on modern stacks.',
        full:
            'We construct high-performance single page and multi-page web applications tailored to your specific workflow. Built from the ground up, our apps emphasize lightning-fast loading, military-grade security, and responsiveness.',
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
        ),
        color: '#7c5cff',
        stack: ['Next.js (App / Pages Router)', 'React / TypeScript', 'Node.js & Express', 'Prisma ORM', 'PostgreSQL / MongoDB', 'Tailwind CSS'],
        deliverables: [
            'SEO semantic HTML structure',
            'Production build with edge-cached SSR',
            'Full database structure and API endpoints',
            'Admin dashboard with role-based access control',
            'Responsive design tested on 15+ device profiles',
        ],
        duration: '3 - 6 Weeks',
    },
    {
        id: 'ecommerce',
        title: 'E-commerce Platforms',
        tagline: 'Turn visitors into customers with a frictionless checkout.',
        short:
            'Custom-built store architectures engineered to load in milliseconds, scale through sales events, and maximize AOV.',
        full:
            'Custom-built store architectures engineered to load in milliseconds, handle traffic spikes during sales events, and maximize your average order value (AOV) with sleek UX components. We work on Shopify, headless, or fully custom stacks.',
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
        ),
        color: '#3de3c9',
        stack: ['Next.js Commerce', 'Shopify Plus / Headless API', 'Stripe & Razorpay Integration', 'Algolia AI Search', 'Vercel Serverless', 'PostgreSQL'],
        deliverables: [
            'Hyper-fast interactive product catalog',
            'One-click custom cart drawer (side cart)',
            'Automated transactional emails (order placement, checkout recovery)',
            'Full discount code engine and customer billing dashboard',
            'Inventory API synchronization with ERPs',
        ],
        duration: '5 - 8 Weeks',
    },
    {
        id: 'ott',
        title: 'OTT & Streaming Media',
        tagline: 'Deliver premium content globally at scale with zero buffering.',
        short:
            'Enterprise-grade streaming platforms with secure user account locks, watchlist databases, and adaptive playback.',
        full:
            'Enterprise-grade streaming platforms featuring secure user account locks, watchlist databases, high-fidelity player layouts, and cloud transcoding automation pipelines. Built on Mux or Cloudflare Stream with HLS / DASH.',
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
        ),
        color: '#ff7c5c',
        stack: ['Mux / Cloudflare Stream', 'AWS MediaConvert', 'JWT Gated Video Playback', 'Stripe Subscription Billing', 'Express & Redis', 'Amazon S3'],
        deliverables: [
            'Adaptive Bitrate Player (HLS / DASH)',
            'Watchlist database and user profiles management',
            'Content authorization gates (token-based signatures)',
            'Automated transcoding on video upload',
            'Globally optimized CDN delivery setup (Cloudfront)',
        ],
        duration: '8 - 12 Weeks',
    },
]

const process = [
    { step: '01', title: 'Architecture & UX Blueprinting', desc: 'Requirement mapping, Figma high-fidelity UI layout, core architectural framework setup, and database schemas.' },
    { step: '02', title: 'Front-End Layout Engineering', desc: 'Component coding with Tailwind CSS, GSAP animation hooks, responsive layouts, and cross-browser visual validation.' },
    { step: '03', title: 'Back-End Core & API Gateways', desc: 'Serverless functions setup, database endpoints integration, payment webhooks, and CMS connections.' },
    { step: '04', title: 'QA Audits & Production Deploy', desc: 'Lighthouse scoring audit, responsive edge-case checks, load testing, and production deployment on Vercel Edge.' },
]

export default function Services() {
    return (
        <div className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="Services"
                description="Custom web applications, headless e-commerce storefronts, and OTT streaming platforms. Engineered for performance, security, and conversion by Himatnagar's premier web developers."
                keywords={['web development services Himatnagar', 'ecommerce developer Gujarat', 'Next.js agency Himatnagar', 'custom OTT platform development']}
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="Capabilities"
                    title="Services built for the modern web"
                    description="Three categories. Best-in-class execution. Every project ships with performance, security, and conversion as default — not upsells."
                >
                    <Link
                        href="/contact"
                        className="btn-premium px-6 py-3 rounded-xl text-sm font-bold"
                    >
                        Start a project
                    </Link>
                    <Link
                        href="/portfolio"
                        className="btn-outline px-6 py-3 rounded-xl text-sm font-semibold"
                    >
                        See our work
                    </Link>
                </PageHero>

                <section className="section-pad">
                    <div className="max-w-6xl mx-auto px-4 space-y-24">
                        {services.map((s, i) => (
                            <motion.div
                                key={s.id}
                                id={s.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-100px' }}
                                transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start scroll-mt-24"
                            >
                                <div className="lg:col-span-5">
                                    <div
                                        className="inline-flex w-14 h-14 rounded-xl items-center justify-center mb-6"
                                        style={{
                                            background: `${s.color}15`,
                                            color: s.color,
                                            border: `1px solid ${s.color}40`,
                                        }}
                                    >
                                        {s.icon}
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--text)] tracking-tight mb-3">
                                        {s.title}
                                    </h2>
                                    <p className="text-base text-accent font-semibold mb-4">{s.tagline}</p>
                                    <p className="text-sm md:text-base text-muted leading-relaxed mb-6">{s.full}</p>
                                    <div className="flex items-center gap-2 text-xs font-mono text-muted">
                                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyanGlow animate-pulse" />
                                        Typical timeline: {s.duration}
                                    </div>
                                </div>

                                <div className="lg:col-span-7">
                                    <div className="glass-card rounded-2xl p-6 md:p-8 space-y-6">
                                        <div>
                                            <h4 className="text-[11px] uppercase tracking-widest font-bold text-[var(--text)] mb-3 flex items-center gap-2">
                                                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                                Engineering stack
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {s.stack.map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="text-xs font-mono px-3 py-1.5 rounded-md bg-[var(--card-border)] text-[var(--text)] border border-[var(--card-border)]"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div>
                                            <h4 className="text-[11px] uppercase tracking-widest font-bold text-[var(--text)] mb-3 flex items-center gap-2">
                                                <span className="w-1.5 h-1.5 rounded-full bg-cyanGlow" />
                                                Included deliverables
                                            </h4>
                                            <ul className="space-y-2.5">
                                                {s.deliverables.map((d) => (
                                                    <li key={d} className="flex items-start gap-3 text-sm text-[var(--text-soft)]">
                                                        <svg
                                                            className="w-4 h-4 text-cyanGlow mt-0.5 shrink-0"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                            strokeWidth={2.5}
                                                        >
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                        </svg>
                                                        <span>{d}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <section className="section-pad bg-[var(--bg-2)] border-y border-[var(--card-border)]">
                    <div className="max-w-5xl mx-auto px-4">
                        <SectionHeader
                            eyebrow="How we work"
                            title="The same 4-phase process on every project"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {process.map((p, idx) => (
                                <div key={p.step} className="glass-card rounded-2xl p-6">
                                    <div className="flex items-center gap-3 mb-3">
                                        <span className="text-2xl font-black text-accent font-mono">{p.step}</span>
                                        <div className="h-px flex-1 bg-[var(--card-border)]" />
                                    </div>
                                    <h4 className="text-base font-bold text-[var(--text)] mb-2">{p.title}</h4>
                                    <p className="text-sm text-muted leading-relaxed">{p.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="section-pad">
                    <div className="max-w-3xl mx-auto px-4 text-center">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--text)] tracking-tight">
                            Have a project in mind?
                        </h2>
                        <p className="text-muted mt-4">
                            Tell us what you are building. We will respond within one business day with a custom
                            solution blueprint and a week-by-week timeline.
                        </p>
                        <div className="mt-8 flex items-center justify-center gap-3">
                            <Link href="/contact" className="btn-premium px-7 py-3.5 rounded-xl text-sm font-bold">
                                Start a project
                            </Link>
                            <Link href="/pricing" className="btn-outline px-7 py-3.5 rounded-xl text-sm font-semibold">
                                See pricing
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
