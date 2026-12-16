import { useState, useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Check, Plus, ArrowRight } from '@phosphor-icons/react'

import Header from '../components/Header'
import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import SpotlightCard from '../components/SpotlightCard'
import SEO from '../components/SEO'
import { useEditorialMotion } from '../components/MotionPrimitives'
import { pricingFaqs } from '../data/faqs'
import { SITE_URL, breadcrumbSchema, organizationSchema } from '../lib/seo'

const tiers = [
    {
        id: 'informative',
        name: 'Informative',
        price: '₹7,999',
        numericPrice: 7999,
        timeline: '2–3 weeks',
        desc: 'Focused single-page or company profile site.',
        features: [
            'Single-page responsive layout',
            'Next.js static generation',
            'Custom motion & typography',
            'Lead-capture contact form',
            'Core technical SEO setup',
        ],
        cta: 'Inquire for Informative',
    },
    {
        id: 'dynamic',
        name: 'Dynamic',
        price: '₹12,999',
        numericPrice: 12999,
        timeline: '3–5 weeks',
        desc: 'Multi-page corporate portal or CMS-driven catalog.',
        features: [
            'Multi-page architecture',
            'Headless CMS (Sanity / Strapi)',
            'Structured product or case study pages',
            'GSAP scroll & page transitions',
            'Analytics & metadata config',
        ],
        cta: 'Inquire for Dynamic',
    },
    {
        id: 'ecommerce',
        name: 'E-commerce',
        price: '₹47,999',
        numericPrice: 47999,
        timeline: '5–8 weeks',
        desc: 'Online storefront with catalog & payment checkout.',
        features: [
            'Product catalog & variant filtering',
            'Razorpay & Stripe integration',
            'Inventory & order management',
            'Transactional email receipts',
            'Fast mobile cart drawer',
        ],
        highlighted: true,
        cta: 'Inquire for E-commerce',
    },
    {
        id: 'ott',
        name: 'OTT & Streaming',
        price: '₹1,45,999',
        numericPrice: 145999,
        timeline: '8–12 weeks',
        desc: 'Gated video-on-demand or subscription portal.',
        features: [
            'Adaptive HLS/DASH video player',
            'Subscription & entitlement gating',
            'User accounts & watchlists',
            'CDN & transcode pipeline setup',
            'Admin publishing dashboard',
        ],
        cta: 'Inquire for OTT',
    },
]

const scopeModules = [
    { id: 'gsap', label: 'Bespoke GSAP choreography' },
    { id: 'cms', label: 'Editable headless CMS' },
    { id: 'seo', label: 'Schema.org & dynamic OG cards' },
    { id: 'multi', label: 'Multi-language routing' },
]

const compareRows = [
    { feature: 'Routes / pages', values: ['1', '5–10', '10–30', '20–60+'] },
    { feature: 'Custom UI design', values: ['Included', 'Included', 'Included', 'Included'] },
    { feature: 'Headless CMS', values: ['—', 'Included', 'Included', 'Included'] },
    { feature: 'Product catalog', values: ['—', 'Optional', 'Included', '—'] },
    { feature: 'Video CDN & player', values: ['—', '—', '—', 'Included'] },
    { feature: 'Payment gateway', values: ['—', '—', 'Included', 'Subscription'] },
    { feature: 'Admin dashboard', values: ['—', 'Optional', 'Included', 'Included'] },
    { feature: 'Production deploy', values: ['Included', 'Included', 'Included', 'Included'] },
    { feature: 'Post-launch support', values: ['30 days', '30 days', '30 days', '60 days'] },
]

export default function Pricing() {
    const [openFaq, setOpenFaq] = useState(0)
    const [selectedPlan, setSelectedPlan] = useState('dynamic')
    const [selectedModules, setSelectedModules] = useState(['gsap', 'seo'])
    const pageRef = useRef(null)
    useEditorialMotion(pageRef)

    const activeTier = tiers.find((t) => t.id === selectedPlan) || tiers[1]

    const toggleModule = (id) => {
        setSelectedModules((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        )
    }

    return (
        <div ref={pageRef} className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="Website Pricing in Gujarat — from ₹7,999"
                ogEyebrow="Transparent Starting Packages"
                description="Website cost in Gujarat, published upfront: business website from ₹7,999, corporate portal ₹12,999, e-commerce ₹47,999, OTT platform ₹1,45,999. Tapas Devlabs, Himatnagar — serving all Gujarat with transparent quotes."
                keywords={[
                    'website development pricing India',
                    'website cost in Gujarat',
                    'website price Ahmedabad',
                    'website development charges Surat Gujarat',
                    'Next.js website cost Gujarat',
                    'e-commerce website price India',
                    'OTT platform development cost',
                ]}
                jsonLd={[
                    organizationSchema(),
                    breadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'Pricing', path: '/pricing' },
                    ]),
                    {
                        '@type': 'OfferCatalog',
                        name: 'Tapas Devlabs Website & Application Packages',
                        url: `${SITE_URL}/pricing`,
                        itemListElement: tiers.map((t) => ({
                            '@type': 'Offer',
                            name: `${t.name} Package`,
                            description: t.desc,
                            priceCurrency: 'INR',
                            price: String(t.numericPrice),
                            url: `${SITE_URL}/contact?tier=${t.id}`,
                            offeredBy: { '@id': `${SITE_URL}/#organization` },
                        })),
                    },
                    {
                        '@type': 'FAQPage',
                        mainEntity: pricingFaqs.map((f) => ({
                            '@type': 'Question',
                            name: f.q,
                            acceptedAnswer: { '@type': 'Answer', text: f.a },
                        })),
                    },
                ]}
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="Pricing"
                    title="Published starting packages"
                    description="Clear baseline rates so early conversations stay focused on scope, architecture, and timeline."
                >
                    <Link href="/contact" className="btn-primary px-5 py-2.5 rounded-md text-sm">
                        <span>Request a custom quote</span>
                        <ArrowRight size={15} weight="regular" aria-hidden="true" />
                    </Link>
                    <a href="#compare" className="btn-secondary px-5 py-2.5 rounded-md text-sm">
                        <span>Compare packages</span>
                    </a>
                </PageHero>

                <section className="pb-16">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6">
                        <div
                            data-stagger-group
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
                        >
                            {tiers.map((t) => {
                                const isInv = !!t.highlighted
                                return (
                                    <div key={t.id} data-stagger-item>
                                        {isInv ? (
                                            <div className="inverted-surface rounded-xl p-6 flex flex-col justify-between h-full shadow-[0_20px_48px_-20px_rgba(17,17,19,0.28)]">
                                                <div>
                                                    <div className="flex items-center justify-between gap-2 mb-2">
                                                        <h2 className="font-display text-lg font-semibold">
                                                            {t.name}
                                                        </h2>
                                                        <span className="font-mono text-[10px] uppercase tracking-widest opacity-75">
                                                            Full Store
                                                        </span>
                                                    </div>
                                                    <p className="text-xs opacity-75 leading-relaxed min-h-[34px] mb-5">
                                                        {t.desc}
                                                    </p>

                                                    <div className="flex items-baseline gap-1.5 mb-5 pb-5 border-b border-current/20">
                                                        <span className="font-display text-3xl font-semibold tracking-tight tabular-nums">
                                                            {t.price}
                                                        </span>
                                                        <span className="text-xs font-mono opacity-75">
                                                            starting
                                                        </span>
                                                    </div>

                                                    <ul className="space-y-2.5 mb-7">
                                                        {t.features.map((f) => (
                                                            <li
                                                                key={f}
                                                                className="flex items-start gap-2 text-xs opacity-90 leading-snug"
                                                            >
                                                                <Check
                                                                    size={14}
                                                                    weight="regular"
                                                                    aria-hidden="true"
                                                                    className="mt-0.5 shrink-0"
                                                                />
                                                                <span>{f}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                <Link
                                                    href={`/contact?tier=${t.id}`}
                                                    className="w-full py-2.5 px-4 rounded-md text-xs text-center font-medium bg-[var(--bg)] text-[var(--text)] hover:opacity-90 transition-opacity"
                                                >
                                                    {t.cta}
                                                </Link>
                                            </div>
                                        ) : (
                                            <SpotlightCard className="rounded-xl h-full transition-transform duration-300 hover:-translate-y-0.5">
                                                <div className="p-6 flex flex-col justify-between h-full">
                                                    <div>
                                                        <h2 className="font-display text-lg font-semibold text-[var(--text)] mb-2">
                                                            {t.name}
                                                        </h2>
                                                        <p className="text-xs text-muted leading-relaxed min-h-[34px] mb-5">
                                                            {t.desc}
                                                        </p>

                                                        <div className="flex items-baseline gap-1.5 mb-5 pb-5 border-b border-[var(--border)]">
                                                            <span className="font-display text-3xl font-semibold tracking-tight text-[var(--text)] tabular-nums">
                                                                {t.price}
                                                            </span>
                                                            <span className="text-xs text-muted font-mono">
                                                                starting
                                                            </span>
                                                        </div>

                                                        <ul className="space-y-2.5 mb-7">
                                                            {t.features.map((f) => (
                                                                <li
                                                                    key={f}
                                                                    className="flex items-start gap-2 text-xs text-[var(--text-soft)] leading-snug"
                                                                >
                                                                    <Check
                                                                        size={14}
                                                                        weight="regular"
                                                                        aria-hidden="true"
                                                                        className="text-[var(--text)] mt-0.5 shrink-0"
                                                                    />
                                                                    <span>{f}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>

                                                    <Link
                                                        href={`/contact?tier=${t.id}`}
                                                        className="btn-secondary w-full py-2.5 px-4 rounded-md text-xs text-center"
                                                    >
                                                        <span>{t.cta}</span>
                                                    </Link>
                                                </div>
                                            </SpotlightCard>
                                        )}
                                    </div>
                                )
                            })}
                        </div>

                        {/* Interactive Scope Builder */}
                        <div data-reveal className="mt-10 surface-card rounded-2xl p-6 sm:p-8">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                                <div className="lg:col-span-7 space-y-5">
                                    <div>
                                        <div className="eyebrow mb-3">1 · Select Base Package</div>
                                        <div className="flex flex-wrap gap-2">
                                            {tiers.map((t) => {
                                                const active = t.id === selectedPlan
                                                return (
                                                    <button
                                                        key={t.id}
                                                        type="button"
                                                        onClick={() => setSelectedPlan(t.id)}
                                                        className={`relative px-3.5 py-1.5 rounded-md text-xs font-mono border transition-colors ${
                                                            active
                                                                ? 'text-[var(--accent-fg)] border-[var(--accent)]'
                                                                : 'text-muted border-[var(--border)] hover:text-[var(--text)]'
                                                        }`}
                                                    >
                                                        {active && (
                                                            <motion.span
                                                                layoutId="scope-pill"
                                                                className="absolute inset-0 rounded-md bg-[var(--accent)]"
                                                                transition={{
                                                                    type: 'spring',
                                                                    stiffness: 420,
                                                                    damping: 34,
                                                                }}
                                                            />
                                                        )}
                                                        <span className="relative z-10">{t.name}</span>
                                                    </button>
                                                )
                                            })}
                                        </div>
                                    </div>

                                    <div>
                                        <div className="eyebrow mb-3">2 · Focus Capabilities</div>
                                        <div className="flex flex-wrap gap-2">
                                            {scopeModules.map((mod) => {
                                                const checked = selectedModules.includes(mod.id)
                                                return (
                                                    <button
                                                        key={mod.id}
                                                        type="button"
                                                        onClick={() => toggleModule(mod.id)}
                                                        aria-pressed={checked}
                                                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border transition-colors ${
                                                            checked
                                                                ? 'border-[var(--text)] bg-[var(--surface)] text-[var(--text)]'
                                                                : 'border-[var(--border)] text-muted hover:text-[var(--text)]'
                                                        }`}
                                                    >
                                                        <Check
                                                            size={12}
                                                            weight="bold"
                                                            aria-hidden="true"
                                                            className={checked ? 'opacity-100' : 'opacity-25'}
                                                        />
                                                        <span>{mod.label}</span>
                                                    </button>
                                                )
                                            })}
                                        </div>
                                    </div>
                                </div>

                                <div className="lg:col-span-5 surface-muted rounded-xl p-6 flex flex-col justify-between gap-5">
                                    <div className="flex items-center justify-between gap-4">
                                        <div>
                                            <div className="eyebrow mb-1">Starting Investment</div>
                                            <div className="font-display text-3xl font-semibold text-[var(--text)] tabular-nums">
                                                {activeTier.price}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="eyebrow mb-1">Delivery Window</div>
                                            <div className="font-mono text-sm text-[var(--text)]">
                                                {activeTier.timeline}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="text-xs text-muted">
                                        Selected focus: {selectedModules.length} technical{' '}
                                        {selectedModules.length === 1 ? 'module' : 'modules'} noted for
                                        scoping.
                                    </div>

                                    <Link
                                        href={`/contact?tier=${activeTier.id}${
                                            selectedModules.length
                                                ? `&modules=${selectedModules.join(',')}`
                                                : ''
                                        }`}
                                        className="btn-primary w-full py-3 rounded-md text-xs sm:text-sm"
                                    >
                                        <span>Scope {activeTier.name} build</span>
                                        <ArrowRight size={14} weight="regular" aria-hidden="true" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <p className="text-xs text-muted mt-6">
                            Starting prices cover baseline design, engineering, and deployment. Third-party
                            hosting, domains, and paid APIs are billed at cost.
                        </p>
                    </div>
                </section>

                <section
                    id="compare"
                    className="section-pad bg-[var(--bg-2)] border-y border-[var(--border)] scroll-mt-20"
                >
                    <div className="max-w-6xl mx-auto px-5 sm:px-6">
                        <SectionHeader
                            eyebrow="Comparison"
                            title="What each package includes"
                        />
                        <div className="surface-card rounded-xl overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                                            <th className="p-4 text-xs font-mono uppercase tracking-wider text-muted font-medium">
                                                Scope
                                            </th>
                                            {tiers.map((t) => (
                                                <th key={t.id} className="p-4 text-center">
                                                    <div className="text-xs font-display font-semibold text-[var(--text)]">
                                                        {t.name}
                                                    </div>
                                                    <div className="text-[11px] font-mono text-muted mt-0.5">
                                                        {t.price}
                                                    </div>
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {compareRows.map((row) => (
                                            <tr
                                                key={row.feature}
                                                className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--surface)]/50 transition-colors"
                                            >
                                                <td className="p-4 text-sm text-[var(--text)] font-medium">
                                                    {row.feature}
                                                </td>
                                                {row.values.map((v, j) => (
                                                    <td
                                                        key={j}
                                                        className="p-4 text-center text-xs font-mono text-muted"
                                                    >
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
                    <div className="max-w-3xl mx-auto px-5 sm:px-6">
                        <SectionHeader eyebrow="Questions" title="Pricing FAQ" />
                        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                            {pricingFaqs.map((f, i) => {
                                const isOpen = openFaq === i
                                return (
                                    <div key={f.q}>
                                        <button
                                            type="button"
                                            onClick={() => setOpenFaq(isOpen ? -1 : i)}
                                            aria-expanded={isOpen}
                                            className="w-full py-5 text-left flex items-center justify-between gap-4"
                                        >
                                            <span className="font-display text-base font-medium text-[var(--text)]">
                                                {f.q}
                                            </span>
                                            <Plus
                                                size={16}
                                                weight="regular"
                                                aria-hidden="true"
                                                className={`shrink-0 text-muted transition-transform duration-200 ${
                                                    isOpen ? 'rotate-45 text-[var(--text)]' : ''
                                                }`}
                                            />
                                        </button>
                                        <motion.div
                                            initial={false}
                                            animate={{
                                                height: isOpen ? 'auto' : 0,
                                                opacity: isOpen ? 1 : 0,
                                            }}
                                            transition={{ duration: 0.22 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="text-sm text-muted leading-relaxed pb-5">
                                                {f.a}
                                            </p>
                                        </motion.div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
