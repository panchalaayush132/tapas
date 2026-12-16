import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, ChatCircle, PhoneCall, MapPin } from '@phosphor-icons/react'

import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Breadcrumbs from '../../components/Breadcrumbs'
import SEO from '../../components/SEO'
import SectionHeader from '../../components/SectionHeader'
import SpotlightCard from '../../components/SpotlightCard'
import { useEditorialMotion } from '../../components/MotionPrimitives'
import { getCity, gujaratCities, cityPath, WHATSAPP_LINK, PHONE_LINK } from '../../data/gujarat'
import {
    SITE_URL,
    breadcrumbSchema,
    organizationSchema,
    cityLocalBusinessSchema,
    faqSchema,
    serviceSchema,
} from '../../lib/seo'

const serviceCards = [
    {
        title: 'Business Website',
        price: '₹7,999',
        desc: 'Single-page or small business website with WhatsApp enquiry, Google-ready SEO and mobile-first design.',
        href: '/pricing',
    },
    {
        title: 'Corporate Portal / CMS',
        price: '₹12,999',
        desc: 'Multi-page website you can edit yourself — services, catalogue, gallery, blog and enquiry forms.',
        href: '/pricing',
    },
    {
        title: 'E-commerce Store',
        price: '₹47,999',
        desc: 'Online store with product catalogue, Razorpay payments, order emails and fast mobile checkout.',
        href: '/services#ecommerce',
    },
    {
        title: 'Custom Web App / OTT',
        price: '₹1,45,999',
        desc: 'Customer portals, dashboards and streaming platforms engineered on Next.js with full code handover.',
        href: '/services#ott',
    },
]

export default function CityPage({ city }) {
    const pageRef = useRef(null)
    useEditorialMotion(pageRef, [city?.slug])
    if (!city) return null

    const otherCities = gujaratCities.filter((c) => c.slug !== city.slug)
    const faqs = [
        {
            q: `How much does a website cost in ${city.name}?`,
            a: `Websites by Tapas Devlabs for ${city.name} businesses start at ₹7,999 (single-page business site), ₹12,999 (multi-page CMS portal), ₹47,999 (e-commerce store) and ₹1,45,999 (custom web app / OTT). Your exact quote is scoped in writing before we start — domain and hosting are billed at cost.`,
        },
        {
            q: `How long does it take to build a website for a ${city.name} business?`,
            a: `A focused business website ships in 2–3 weeks, a CMS portal in 3–5 weeks, and e-commerce in 5–8 weeks. You get a live staging link and weekly reviews, whether you are in ${city.name} or meeting us from our Himatnagar studio in Sabarkantha.`,
        },
        {
            q: `Do you build websites for ${city.industries[0]} businesses in ${city.name}?`,
            a: `Yes. We specialise in websites for ${city.industries.join(', ')} businesses in ${city.name} — specification-first catalogues, WhatsApp enquiry flows and local SEO so ${city.name} customers find you on Google first.`,
        },
        {
            q: `Can we meet in person in ${city.name}?`,
            a: `We are based in Himatnagar, Gujarat (383001). We meet North Gujarat clients in person and run structured video reviews with live staging links for clients in ${city.name} and across ${city.region} — you always talk directly to the founders.`,
        },
    ]

    return (
        <div ref={pageRef} className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title={`Website Development in ${city.name}, Gujarat — from ₹7,999 | Tapas Devlabs`}
                ogEyebrow={`Tapas Devlabs · ${city.region}, Gujarat`}
                description={`Best website development company for ${city.name}, Gujarat. Affordable business websites from ₹7,999, e-commerce from ₹47,999 — fast Next.js sites with WhatsApp enquiry & local SEO by Tapas Devlabs, Himatnagar. Reply in 24 hrs.`}
                keywords={[
                    `website development in ${city.name}`,
                    `website developer ${city.name}`,
                    `best website design company ${city.name}`,
                    `web development ${city.name} Gujarat`,
                    `website cost in ${city.name}`,
                    `ecommerce website ${city.name}`,
                    ...city.industries.map((i) => `${i} website ${city.name}`),
                ]}
                jsonLd={[
                    organizationSchema(),
                    cityLocalBusinessSchema(city),
                    breadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'Website Development Gujarat', path: '/website-development-gujarat' },
                        { name: `Website Development in ${city.name}`, path: cityPath(city.slug) },
                    ]),
                    serviceSchema(),
                    faqSchema(faqs),
                    {
                        '@type': 'WebPage',
                        '@id': `${SITE_URL}${cityPath(city.slug)}/#webpage`,
                        url: `${SITE_URL}${cityPath(city.slug)}`,
                        name: `Website Development in ${city.name}, Gujarat — Tapas Devlabs`,
                        isPartOf: { '@id': `${SITE_URL}/#website` },
                        about: { '@id': `${SITE_URL}${cityPath(city.slug)}/#localbusiness` },
                        inLanguage: 'en-IN',
                    },
                ]}
            />
            <Header />

            <main>
                <section className="relative pt-32 pb-14 md:pt-44 md:pb-16 overflow-hidden">
                    <div className="arch-grid absolute inset-0 pointer-events-none opacity-50" aria-hidden="true" />
                    <div className="max-w-6xl mx-auto px-5 sm:px-6 relative">
                        <Breadcrumbs
                            items={[
                                { name: 'Home', path: '/' },
                                { name: 'Gujarat', path: '/website-development-gujarat' },
                                { name: city.name, path: cityPath(city.slug) },
                            ]}
                        />
                        <div data-hero-fade className="eyebrow mb-4 inline-flex items-center gap-2">
                            <MapPin size={14} weight="fill" aria-hidden="true" className="text-[var(--saffron)]" />
                            {city.region} · Serving {city.name} remotely &amp; in person
                        </div>
                        <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-semibold tracking-[-0.035em] leading-[1.04] text-[var(--text)] max-w-3xl overflow-hidden">
                            <span data-hero-line className="block">
                                Website Development in <span className="text-[var(--saffron)]">{city.name}</span>
                            </span>
                        </h1>
                        <p data-hero-fade className="mt-6 text-base sm:text-lg text-[var(--text-soft)] leading-relaxed max-w-2xl">
                            {city.blurb}
                        </p>

                        <div data-hero-fade className="mt-8 flex flex-wrap gap-3">
                            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary btn-whatsapp px-6 py-3.5 rounded-full text-sm">
                                <ChatCircle size={18} weight="fill" aria-hidden="true" /> Get {city.name} pricing on WhatsApp
                            </a>
                            <a href={PHONE_LINK} className="btn-secondary px-6 py-3.5 rounded-full text-sm">
                                <PhoneCall size={16} weight="bold" aria-hidden="true" /> Call the founders
                            </a>
                            <Link href="/pricing" className="btn-secondary px-6 py-3.5 rounded-full text-sm">
                                See transparent pricing <ArrowRight size={15} weight="regular" aria-hidden="true" />
                            </Link>
                        </div>

                        <div data-stagger-group className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { label: 'Websites from', value: '₹7,999' },
                                { label: 'Reply within', value: '24 hrs' },
                                { label: 'Timeline', value: '2–8 weeks' },
                                { label: 'Code ownership', value: '100% yours' },
                            ].map((s) => (
                                <div key={s.label} data-stagger-item>
                                    <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text)]">{s.value}</div>
                                    <div className="eyebrow mt-1">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Localities + industries */}
                <section className="section-pad bg-[var(--bg-2)] border-y border-[var(--border)]">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
                        <div className="lg:col-span-7" data-reveal>
                            <div className="eyebrow mb-4">Areas in {city.name} we serve</div>
                            <div className="flex flex-wrap gap-2.5">
                                {city.localities.map((loc) => (
                                    <span key={loc} className="city-chip cursor-default">
                                        <MapPin size={13} weight="fill" aria-hidden="true" className="text-[var(--saffron)]" /> {loc}, {city.name}
                                    </span>
                                ))}
                            </div>
                            <p className="mt-6 text-sm text-muted leading-relaxed max-w-xl">
                                Not listed? If your business is in {city.name} district, we very likely serve it — send a
                                WhatsApp message with your business type and we will confirm timeline and pricing within one business day.
                            </p>
                        </div>
                        <div className="lg:col-span-5" data-reveal>
                            <div className="eyebrow mb-4">Industries in {city.name}</div>
                            <ul className="space-y-3">
                                {city.industries.map((ind) => (
                                    <li key={ind} className="flex items-start gap-2.5 text-sm text-[var(--text-soft)] surface-card rounded-xl px-4 py-3">
                                        <Check size={16} weight="bold" aria-hidden="true" className="text-[var(--saffron)] mt-0.5 shrink-0" />
                                        <span><strong className="text-[var(--text)]">{ind}</strong> websites — catalogues, enquiry flows &amp; local SEO for {city.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Services & pricing */}
                <section className="section-pad">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6">
                        <SectionHeader
                            eyebrow={`Website Services in ${city.name}`}
                            title={`Transparent ${city.name} website pricing`}
                            description="Published starting prices — no hidden agency overhead. Final quote scoped in writing before kickoff."
                        />
                        <div data-stagger-group className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {serviceCards.map((s) => (
                                <div key={s.title} data-stagger-item>
                                    <SpotlightCard className="rounded-2xl h-full">
                                        <Link href={s.href} className="block p-6 h-full group">
                                            <div className="eyebrow mb-2">Starting at</div>
                                            <div className="font-display text-3xl font-semibold tracking-tight text-[var(--text)] mb-3">{s.price}</div>
                                            <h3 className="font-display text-base font-semibold text-[var(--text)] mb-2">{s.title}</h3>
                                            <p className="text-sm text-muted leading-relaxed mb-4">{s.desc}</p>
                                            <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text)]">
                                                View details <ArrowUpRight size={13} weight="bold" aria-hidden="true" className="text-[var(--saffron)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                            </span>
                                        </Link>
                                    </SpotlightCard>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* City FAQ */}
                <section className="section-pad bg-[var(--bg-2)] border-y border-[var(--border)]">
                    <div className="max-w-3xl mx-auto px-5 sm:px-6">
                        <SectionHeader eyebrow={`${city.name} FAQ`} title={`Questions from ${city.name} businesses`} />
                        <div data-reveal className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                            {faqs.map((f) => (
                                <div key={f.q} className="py-5" data-reveal-item>
                                    <h3 className="font-display text-base font-semibold text-[var(--text)] mb-2">{f.q}</h3>
                                    <p className="text-sm text-muted leading-relaxed">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Nearby cities internal links */}
                <section className="section-pad">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6">
                        <SectionHeader eyebrow="Also serving" title="Nearby cities in Gujarat" description="The same founder-direct process, everywhere in Gujarat." />
                        <div data-reveal className="flex flex-wrap gap-2.5">
                            {otherCities.map((c) => (
                                <Link key={c.slug} href={cityPath(c.slug)} className="city-chip">
                                    <MapPin size={13} weight="fill" aria-hidden="true" className="text-[var(--saffron)]" />
                                    Website Development in {c.name}
                                </Link>
                            ))}
                        </div>

                        <div data-reveal className="inverted-surface rounded-3xl p-8 sm:p-12 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-8">
                                <div className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-70 mb-3">Ready when you are · {city.name}</div>
                                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.08]">
                                    Let&apos;s build your {city.name} website — starting ₹7,999.
                                </h2>
                                <p className="text-sm sm:text-base opacity-80 mt-4 max-w-xl leading-relaxed">
                                    Send a WhatsApp message or a short brief. You will hear back from the founders within one
                                    business day with honest pricing and a realistic timeline.
                                </p>
                            </div>
                            <div className="lg:col-span-4 flex flex-col gap-3">
                                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-whatsapp inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium w-full">
                                    <ChatCircle size={17} weight="fill" aria-hidden="true" /> WhatsApp us
                                </a>
                                <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium border border-current/30 hover:border-current transition-colors w-full">
                                    Start a project <ArrowRight size={15} weight="regular" aria-hidden="true" />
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

export async function getStaticPaths() {
    return {
        paths: gujaratCities.map((c) => ({ params: { city: c.slug } })),
        fallback: false,
    }
}

export async function getStaticProps({ params }) {
    const city = getCity(params.city)
    if (!city) return { notFound: true }
    return { props: { city } }
}
