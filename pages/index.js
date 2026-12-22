import { useRef, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
    ArrowRight,
    ArrowUpRight,
    Code,
    ShoppingBag,
    MonitorPlay,
    Check,
    Plus,
    ChatCircle,
} from '@phosphor-icons/react'

import Header from '../components/Header'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import CraftTicker from '../components/CraftTicker'
import SectionHeader from '../components/SectionHeader'
import SpotlightCard from '../components/SpotlightCard'
import SEO from '../components/SEO'
import { useEditorialMotion } from '../components/MotionPrimitives'
import { projects } from '../data/portfolio'
import { generalFaqs } from '../data/faqs'
import { WHATSAPP_LINK } from '../data/gujarat'
import { CityCluster, IndustryGrid } from '../components/GujaratSections'
import { SITE_URL, organizationSchema, websiteSchema, serviceSchema, faqSchema } from '../lib/seo'

const capabilities = [
    {
        num: '01',
        id: 'web-apps',
        title: 'Custom Web Applications & Portals',
        price: 'From ₹7,999',
        timeline: '2–5 weeks',
        desc: 'Fast, structured Next.js websites, B2B catalogs, and internal web software built for clarity and longevity.',
        stack: ['Next.js', 'React', 'Tailwind CSS', 'PostgreSQL', 'Prisma'],
        deliverables: [
            'Edge-cached SSR or static delivery',
            'Structured product or service architecture',
            'Technical SEO + Schema.org metadata',
        ],
        href: '/services#web-apps',
        Icon: Code,
    },
    {
        num: '02',
        id: 'ecommerce',
        title: 'E-commerce Storefronts',
        price: 'From ₹47,999',
        timeline: '5–8 weeks',
        desc: 'Headless storefronts with sub-second catalog navigation, custom cart flows, and Razorpay or Stripe checkout.',
        stack: ['Next.js Commerce', 'Headless Shopify', 'Razorpay', 'Stripe'],
        deliverables: [
            'Filterable catalog & variant swatches',
            'Slide-over cart drawer & single-page checkout',
            'Inventory & automated order receipts',
        ],
        href: '/services#ecommerce',
        Icon: ShoppingBag,
    },
    {
        num: '03',
        id: 'ott',
        title: 'OTT & Streaming Platforms',
        price: 'From ₹1,45,999',
        timeline: '8–12 weeks',
        desc: 'Subscription video platforms with signed playback, multi-bitrate HLS delivery, and content admin consoles.',
        stack: ['Mux / Cloudflare Stream', 'AWS MediaConvert', 'Signed JWT', 'Stripe Billing'],
        deliverables: [
            'Adaptive bitrate HLS / DASH player',
            'Member profiles, watchlists & entitlements',
            'Automated upload-to-CDN transcode pipeline',
        ],
        href: '/services#ott',
        Icon: MonitorPlay,
    },
]

const workflow = [
    {
        step: '01',
        title: 'Scope & Architecture',
        desc: 'We align on business goals, sitemap, data schema, and a realistic week-by-week schedule before writing code.',
        artifact: 'Written scope, route map & database schema',
        points: [
            'Requirements & buyer flow mapping',
            'Fixed milestone timeline',
            'Stack & hosting selection',
        ],
    },
    {
        step: '02',
        title: 'Interface & Hierarchy',
        desc: 'Clean typography, intentional whitespace, and mobile-first layouts engineered for real buyers — not template flair.',
        artifact: 'Component system & interactive prototypes',
        points: [
            'Swiss editorial layout grid',
            'Accessible light & dark themes',
            'Mobile-first responsive specs',
        ],
    },
    {
        step: '03',
        title: 'Engineering & Motion',
        desc: 'Production Next.js implementation with restrained GSAP/Framer motion, accessible controls, and strict performance budgets.',
        artifact: 'Live staging preview URL updated weekly',
        points: [
            'GSAP ScrollTrigger & SplitText motion',
            'Core Web Vitals optimization',
            'API & payment/CMS wiring',
        ],
    },
    {
        step: '04',
        title: 'Deployment & Handover',
        desc: 'Full repository ownership, production DNS/SSL setup, and 30 days of direct post-launch support from the founders.',
        artifact: 'Full Git repository & production launch',
        points: [
            'Custom domain, SSL & SEO metadata',
            '100% code & asset ownership',
            '30-day direct founder support',
        ],
    },
]

export default function Home() {
    const pageRef = useRef(null)
    const [activeCap, setActiveCap] = useState(0)
    const [activeStep, setActiveStep] = useState(0)
    useEditorialMotion(pageRef)

    const featured = projects[0]
    const currentStep = workflow[activeStep]

    return (
        <div ref={pageRef} className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="Website Development Company in Gujarat — Tapas Devlabs, Himatnagar"
                description="Tapas Devlabs builds fast, SEO-ready websites for Gujarat businesses from ₹7,999 — B2B portals, e-commerce stores & Next.js web apps. Serving Ahmedabad, Surat, Vadodara, Rajkot, Morbi & all India from Himatnagar. WhatsApp for a free quote, reply in 24 hrs."
                ogEyebrow="Tapas Devlabs · Himatnagar, Gujarat"
                keywords={[
                    'website development company in Gujarat',
                    'best website developer in Gujarat',
                    'website development Ahmedabad',
                    'website development Surat',
                    'web developer Vadodara',
                    'website development Rajkot',
                    'Next.js web development studio',
                    'B2B portal development India',
                    'website developer Himatnagar Gujarat',
                    'custom e-commerce Next.js',
                    'website cost in Gujarat',
                ]}
                jsonLd={[
                    organizationSchema(),
                    websiteSchema(),
                    serviceSchema(),
                    faqSchema(generalFaqs.slice(-4)),
                    {
                        '@type': 'WebPage',
                        '@id': `${SITE_URL}/#webpage`,
                        url: SITE_URL,
                        name: 'Website Development Company in Gujarat — Tapas Devlabs',
                        isPartOf: { '@id': `${SITE_URL}/#website` },
                        about: { '@id': `${SITE_URL}/#organization` },
                        inLanguage: 'en-IN',
                        dateModified: '2026-12-01',
                    },
                ]}
            />

            <Header />

            <main>
                <Hero />

                <CraftTicker />

                {/* Selected Work — Amogh Supply Editorial Stage */}
                {featured && (
                    <section className="section-pad bg-[var(--bg-2)] border-b border-[var(--border)]">
                        <div className="max-w-6xl mx-auto px-5 sm:px-6">
                            <SectionHeader
                                eyebrow="Selected Work"
                                title="Shipped for real operations"
                                description="We only publish verified client work. Here is our recent live launch."
                            />

                            <div data-reveal>
                                <SpotlightCard className="rounded-2xl">
                                    <div className="grid grid-cols-1 lg:grid-cols-12">
                                        {/* Architectural Dark Stage framing crisp white logo plaque */}
                                        <div className="lg:col-span-5 relative bg-[#111113] border-b lg:border-b-0 lg:border-r border-[var(--border)] p-8 sm:p-12 flex flex-col justify-between min-h-[320px] overflow-hidden">
                                            {/* Mineral strata texture */}
                                            <div className="absolute inset-0 opacity-[0.16] pointer-events-none" style={{ background: 'repeating-linear-gradient(168deg, transparent 0 26px, rgba(255,255,255,0.55) 26px 27px, transparent 27px 44px, rgba(255,255,255,0.35) 44px 45px)' }} aria-hidden="true" />
                                            <span className="absolute -bottom-5 -right-2 font-display text-[7rem] font-bold leading-none text-transparent pointer-events-none select-none" style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.14)' }} aria-hidden="true">01</span>
                                            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#91919c]">
                                                <span>CASE 01</span>
                                                <span className="inline-flex items-center gap-1.5 text-[#f4f4f2]">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[#5b9bff]" />
                                                    Live · 2026
                                                </span>
                                            </div>

                                            <div className="my-6 bg-white rounded-xl p-8 sm:p-10 flex items-center justify-center shadow-lg">
                                                <img
                                                    data-parallax-media
                                                    src={featured.logo}
                                                    alt={`${featured.title} logo`}
                                                    className="max-h-32 w-auto object-contain transition-transform duration-500 ease-out hover:scale-[1.04]"
                                                />
                                            </div>

                                            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#91919c]">
                                                <span>{featured.location}</span>
                                                <span>amoghsupply.com</span>
                                            </div>
                                        </div>

                                        <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                                            <div>
                                                <div className="flex flex-wrap items-center gap-3 mb-4">
                                                    <span className="eyebrow">{featured.category}</span>
                                                    <span className="text-muted text-xs">·</span>
                                                    <span className="eyebrow">{featured.year}</span>
                                                </div>

                                                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text)] mb-3">
                                                    {featured.title} — {featured.subtitle}
                                                </h3>

                                                <p className="text-sm sm:text-base text-[var(--text-soft)] leading-relaxed mb-6">
                                                    {featured.summary}
                                                </p>

                                                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[var(--border)] mb-6">
                                                    {featured.specs.map((spec) => (
                                                        <div key={spec.label}>
                                                            <dt className="eyebrow mb-1">{spec.label}</dt>
                                                            <dd className="text-xs font-medium text-[var(--text)]">
                                                                {spec.value}
                                                            </dd>
                                                        </div>
                                                    ))}
                                                </dl>

                                                <div className="flex flex-wrap gap-2 mb-8">
                                                    {featured.tags.map((t) => (
                                                        <span key={t} className="tag-pill">
                                                            {t}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-4">
                                                <Link
                                                    href={`/portfolio/${featured.slug}`}
                                                    className="btn-primary px-5 py-2.5 rounded-md text-xs sm:text-sm"
                                                >
                                                    <span>Read case study</span>
                                                    <ArrowRight size={15} weight="regular" aria-hidden="true" />
                                                </Link>
                                                {featured.liveUrl && (
                                                    <a
                                                        href={featured.liveUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="btn-secondary px-5 py-2.5 rounded-md text-xs sm:text-sm"
                                                    >
                                                        <span>Visit amoghsupply.com</span>
                                                        <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </SpotlightCard>
                            </div>
                        </div>
                    </section>
                )}

                {/* Capabilities — Interactive Editorial Index */}
                <section className="section-pad">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6">
                        <SectionHeader
                            eyebrow="Capabilities"
                            title="Three tracks, engineered end-to-end"
                            description="Select any discipline to inspect stack, deliverables, and starting investment."
                        />

                        <div data-reveal className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                            {capabilities.map(({ num, id, title, price, timeline, desc, stack, deliverables, href, Icon }, idx) => {
                                const isOpen = activeCap === idx
                                return (
                                    <div key={id} className="transition-colors">
                                        <button
                                            type="button"
                                            onClick={() => setActiveCap(idx)}
                                            aria-expanded={isOpen}
                                            className="w-full py-6 sm:py-8 text-left grid grid-cols-1 md:grid-cols-12 gap-4 items-center group"
                                        >
                                            <div className="md:col-span-6 flex items-center gap-4 sm:gap-6">
                                                <span className="eyebrow w-7">{num}</span>
                                                <Icon
                                                    size={20}
                                                    weight="regular"
                                                    aria-hidden="true"
                                                    className={`shrink-0 transition-colors ${
                                                        isOpen
                                                            ? 'text-[var(--text)]'
                                                            : 'text-muted group-hover:text-[var(--text)]'
                                                    }`}
                                                />
                                                <h3
                                                    className={`font-display text-xl sm:text-2xl tracking-tight transition-colors ${
                                                        isOpen
                                                            ? 'font-semibold text-[var(--text)]'
                                                            : 'font-medium text-[var(--text-soft)] group-hover:text-[var(--text)]'
                                                    }`}
                                                >
                                                    {title}
                                                </h3>
                                            </div>

                                            <div className="md:col-span-4 flex items-center gap-4 md:justify-end">
                                                <span className="font-mono text-xs sm:text-sm text-[var(--text)]">
                                                    {price}
                                                </span>
                                                <span className="text-muted text-xs">·</span>
                                                <span className="font-mono text-xs text-muted">
                                                    {timeline}
                                                </span>
                                            </div>

                                            <div className="md:col-span-2 flex md:justify-end">
                                                <span className="w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center text-muted group-hover:border-[var(--text)] group-hover:text-[var(--text)] transition-colors">
                                                    <Plus
                                                        size={14}
                                                        weight="regular"
                                                        aria-hidden="true"
                                                        className={`transition-transform duration-200 ${
                                                            isOpen ? 'rotate-45 text-[var(--text)]' : ''
                                                        }`}
                                                    />
                                                </span>
                                            </div>
                                        </button>

                                        <AnimatePresence initial={false}>
                                            {isOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="pb-8 pt-2 pl-0 md:pl-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                                                        <div className="lg:col-span-7 space-y-4">
                                                            <p className="text-sm sm:text-base text-[var(--text-soft)] leading-relaxed max-w-xl">
                                                                {desc}
                                                            </p>
                                                            <div className="flex flex-wrap gap-2">
                                                                {stack.map((s) => (
                                                                    <span key={s} className="tag-pill">
                                                                        {s}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>

                                                        <div className="lg:col-span-5 surface-muted rounded-xl p-5 space-y-4">
                                                            <ul className="space-y-2">
                                                                {deliverables.map((d) => (
                                                                    <li
                                                                        key={d}
                                                                        className="flex items-start gap-2 text-xs text-[var(--text-soft)]"
                                                                    >
                                                                        <Check
                                                                            size={14}
                                                                            weight="regular"
                                                                            aria-hidden="true"
                                                                            className="text-[var(--text)] mt-0.5 shrink-0"
                                                                        />
                                                                        <span>{d}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                            <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between">
                                                                <Link
                                                                    href={href}
                                                                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text)] hover:underline underline-offset-4"
                                                                >
                                                                    <span>Full technical scope</span>
                                                                    <ArrowRight
                                                                        size={13}
                                                                        weight="regular"
                                                                        aria-hidden="true"
                                                                    />
                                                                </Link>
                                                                <Link
                                                                    href="/pricing"
                                                                    className="eyebrow hover:text-[var(--text)] transition-colors"
                                                                >
                                                                    Compare →
                                                                </Link>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* Interactive Process Scrubber */}
                <section className="section-pad bg-[var(--bg-2)] border-y border-[var(--border)]">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6">
                        <SectionHeader
                            eyebrow="Process"
                            title="How projects move from brief to production"
                            description="Inspect each phase of our milestone-driven workflow."
                        />

                        <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                            <div className="lg:col-span-5 space-y-4">
                                <div className="h-[2px] w-full bg-[var(--border)] overflow-hidden rounded-full">
                                    <motion.div
                                        className="h-full bg-[var(--text)]"
                                        animate={{ width: `${((activeStep + 1) / workflow.length) * 100}%` }}
                                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                    />
                                </div>

                                <div
                                    role="tablist"
                                    aria-label="Studio workflow phases"
                                    className="flex flex-col divide-y divide-[var(--border)] border-b border-[var(--border)]"
                                >
                                    {workflow.map((w, idx) => {
                                        const selected = idx === activeStep
                                        return (
                                            <button
                                                key={w.step}
                                                role="tab"
                                                type="button"
                                                aria-selected={selected}
                                                onClick={() => setActiveStep(idx)}
                                                className="relative py-4 px-3 text-left flex items-center justify-between gap-4 transition-colors"
                                            >
                                                {selected && (
                                                    <motion.span
                                                        layoutId="workflow-active"
                                                        className="absolute left-0 top-2 bottom-2 w-[2px] bg-[var(--text)]"
                                                        transition={{
                                                            type: 'spring',
                                                            stiffness: 380,
                                                            damping: 32,
                                                        }}
                                                    />
                                                )}
                                                <div className="flex items-center gap-4 pl-2">
                                                    <span className="eyebrow">{w.step}</span>
                                                    <span
                                                        className={`font-display text-base transition-colors ${
                                                            selected
                                                                ? 'font-semibold text-[var(--text)]'
                                                                : 'font-normal text-muted hover:text-[var(--text)]'
                                                        }`}
                                                    >
                                                        {w.title}
                                                    </span>
                                                </div>
                                                <ArrowRight
                                                    size={14}
                                                    weight="regular"
                                                    aria-hidden="true"
                                                    className={`transition-all duration-200 ${
                                                        selected
                                                            ? 'opacity-100 translate-x-0 text-[var(--text)]'
                                                            : 'opacity-0 -translate-x-1'
                                                    }`}
                                                />
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>

                            <div className="lg:col-span-7">
                                <div className="surface-card rounded-2xl p-7 sm:p-9 min-h-[260px] flex flex-col justify-between">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={currentStep.step}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -8 }}
                                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                                            className="space-y-6"
                                        >
                                            <div>
                                                <div className="eyebrow mb-2">
                                                    Phase {currentStep.step} · Output: {currentStep.artifact}
                                                </div>
                                                <h3 className="font-display text-2xl font-semibold text-[var(--text)] mb-3">
                                                    {currentStep.title}
                                                </h3>
                                                <p className="text-sm sm:text-base text-[var(--text-soft)] leading-relaxed">
                                                    {currentStep.desc}
                                                </p>
                                            </div>

                                            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-[var(--border)]">
                                                {currentStep.points.map((pt) => (
                                                    <li
                                                        key={pt}
                                                        className="flex items-start gap-2 text-xs text-muted leading-snug"
                                                    >
                                                        <Check
                                                            size={14}
                                                            weight="regular"
                                                            aria-hidden="true"
                                                            className="text-[var(--text)] mt-0.5 shrink-0"
                                                        />
                                                        <span>{pt}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <IndustryGrid />
                <CityCluster />

                {/* Gujarat FAQ preview — featured-snippet optimised */}
                <section className="section-pad bg-[var(--bg-2)] border-y border-[var(--border)]">
                    <div className="max-w-3xl mx-auto px-5 sm:px-6">
                        <SectionHeader
                            eyebrow="Gujarat FAQ"
                            title="Website cost & process in Gujarat, answered"
                        />
                        <div data-reveal className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                            {generalFaqs.slice(-4).map((f) => (
                                <div key={f.q} className="py-6" data-reveal-item>
                                    <h3 className="font-display text-base sm:text-lg font-semibold text-[var(--text)] mb-2">{f.q}</h3>
                                    <p className="text-sm text-muted leading-relaxed">{f.a}</p>
                                </div>
                            ))}
                        </div>
                        <div data-reveal className="mt-6 text-center">
                            <Link href="/faq" className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--text)]">
                                <span>Read all FAQs</span> <ArrowRight size={14} weight="regular" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Inverted High-Contrast Closing Band */}
                <section className="section-pad">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6">
                        <div
                            data-reveal
                            className="inverted-surface rounded-2xl p-8 sm:p-12 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                        >
                            <div className="lg:col-span-8">
                                <div className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-70 mb-3">
                                    Inquiries · Himatnagar & Remote
                                </div>
                                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.08]">
                                    Planning a new site or custom web product?
                                </h2>
                                <p className="text-sm sm:text-base opacity-80 mt-4 max-w-xl leading-relaxed">
                                    Send a short brief. We reply within one business day with an
                                    honest assessment, suggested architecture, and timeline.
                                </p>
                            </div>
                            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                                <a
                                    href={WHATSAPP_LINK}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-whatsapp inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium w-full sm:w-auto lg:w-full"
                                >
                                    <ChatCircle size={17} weight="fill" aria-hidden="true" />
                                    <span>WhatsApp for pricing</span>
                                </a>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium bg-[var(--bg)] text-[var(--text)] hover:opacity-90 transition-opacity w-full sm:w-auto lg:w-full"
                                >
                                    <span>Start a project</span>
                                    <ArrowRight size={15} weight="regular" aria-hidden="true" />
                                </Link>
                                <Link
                                    href="/pricing"
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md text-sm font-medium border border-current/30 hover:border-current transition-colors w-full sm:w-auto lg:w-full"
                                >
                                    <span>View starting pricing</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
