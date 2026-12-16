import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, ChatCircle } from '@phosphor-icons/react'

import Header from '../components/Header'
import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import SEO from '../components/SEO'
import { useEditorialMotion } from '../components/MotionPrimitives'
import { CityCluster, IndustryGrid } from '../components/GujaratSections'
import { gujaratCities, cityPath, WHATSAPP_LINK } from '../data/gujarat'
import { generalFaqs } from '../data/faqs'
import {
    SITE_URL,
    breadcrumbSchema,
    organizationSchema,
    serviceSchema,
    faqSchema,
    gujaratCitiesItemListSchema,
} from '../lib/seo'

export default function GujaratHub() {
    const pageRef = useRef(null)
    useEditorialMotion(pageRef)

    return (
        <div ref={pageRef} className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="Website Development Company in Gujarat — Affordable Websites from ₹7,999 | Tapas Devlabs"
                ogEyebrow="Tapas Devlabs · Himatnagar, Gujarat"
                description="Tapas Devlabs is a website development company in Himatnagar, Gujarat building fast, affordable websites for businesses across Ahmedabad, Surat, Vadodara, Rajkot & all Gujarat. Business sites from ₹7,999, e-commerce from ₹47,999. WhatsApp for a free quote."
                keywords={[
                    'website development company in Gujarat',
                    'best website developer in Gujarat',
                    'website development Gujarat',
                    'web development company Gujarat',
                    'affordable website development Gujarat',
                    'website design company Gujarat',
                    'low cost website Gujarat',
                ]}
                jsonLd={[
                    organizationSchema(),
                    breadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'Website Development Gujarat', path: '/website-development-gujarat' },
                    ]),
                    serviceSchema(),
                    gujaratCitiesItemListSchema(),
                    faqSchema(generalFaqs.slice(-4)),
                    {
                        '@type': 'WebPage',
                        '@id': `${SITE_URL}/website-development-gujarat/#webpage`,
                        url: `${SITE_URL}/website-development-gujarat`,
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
                <PageHero
                    eyebrow="Website Development · Gujarat"
                    title="The website development company Gujarat businesses actually recommend"
                    description="From our studio in Himatnagar, Sabarkantha, we build fast, search-ready websites for Gujarat's traders, manufacturers, institutes and brands — Ahmedabad to Vapi, Morbi to Bhavnagar."
                >
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary btn-whatsapp px-6 py-3 rounded-full text-sm">
                        <ChatCircle size={17} weight="fill" aria-hidden="true" /> <span>Get a free quote on WhatsApp</span>
                    </a>
                    <Link href="/pricing" className="btn-secondary px-6 py-3 rounded-full text-sm">
                        <span>See pricing from ₹7,999</span> <ArrowRight size={15} weight="regular" aria-hidden="true" />
                    </Link>
                </PageHero>

                <section className="pb-6">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6">
                        <div data-reveal className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            {[
                                { k: '01', t: 'Founder-direct, always', d: 'The two people you meet are the people who design and code your site. No account managers, no telephone game — in Himatnagar or on a video call from Surat.' },
                                { k: '02', t: 'Built to rank in Gujarat', d: 'Local SEO, city pages, schema markup and sub-2-second mobile loads — so customers searching in Ahmedabad, Rajkot or Morbi find you first.' },
                                { k: '03', t: 'You own everything', d: 'Domain, code and design files are 100% yours on handover. No lock-in, no rented website you lose if you stop paying.' },
                            ].map((c) => (
                                <div key={c.k} className="surface-card surface-card-interactive rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-300" data-reveal-item>
                                    <div className="eyebrow mb-4">{c.k}</div>
                                    <h2 className="font-display text-lg font-semibold text-[var(--text)] mb-2">{c.t}</h2>
                                    <p className="text-sm text-muted leading-relaxed">{c.d}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <IndustryGrid />

                <section className="section-pad">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6">
                        <SectionHeader
                            eyebrow="Cities We Serve"
                            title="Website development in every major Gujarat city"
                            description="Pick your city for local industries, areas, pricing and timelines specific to your market."
                        />
                        <div data-stagger-group className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {gujaratCities.map((c) => (
                                <div key={c.slug} data-stagger-item>
                                    <Link
                                        href={cityPath(c.slug)}
                                        className="surface-card surface-card-interactive group rounded-2xl p-5 block h-full hover:-translate-y-1 transition-transform duration-300"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--text)]">
                                                    Website Development in {c.name}
                                                </h3>
                                                <p className="eyebrow mt-1">{c.region}</p>
                                            </div>
                                            <ArrowUpRight size={18} weight="bold" aria-hidden="true" className="text-[var(--saffron)] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                        </div>
                                        <p className="text-sm text-muted leading-relaxed mt-3 line-clamp-3">{c.blurb}</p>
                                        <span className="inline-block mt-4 text-xs font-medium text-[var(--text)]">
                                            From ₹7,999 · {c.industries[0]}
                                        </span>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <CityCluster />

                <section className="section-pad bg-[var(--bg-2)] border-t border-[var(--border)]">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div>
                            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text)]">
                                Your Gujarat competitors are already ranking. Let&apos;s fix that.
                            </h2>
                            <p className="text-sm text-muted mt-2 max-w-lg">
                                One WhatsApp message gets you honest pricing, a realistic timeline and a straight answer — within one business day.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3 shrink-0">
                            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary btn-whatsapp px-6 py-3 rounded-full text-sm">
                                <ChatCircle size={17} weight="fill" aria-hidden="true" /> <span>Chat on WhatsApp</span>
                            </a>
                            <Link href="/contact" className="btn-primary px-6 py-3 rounded-full text-sm">
                                <span>Start a project</span> <ArrowRight size={15} weight="regular" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}
