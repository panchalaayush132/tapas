import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react'

import Header from '../../components/Header'
import Footer from '../../components/Footer'
import PageHero from '../../components/PageHero'
import SpotlightCard from '../../components/SpotlightCard'
import SEO from '../../components/SEO'
import { useEditorialMotion } from '../../components/MotionPrimitives'
import { projects } from '../../data/portfolio'
import { SITE_URL, breadcrumbSchema, organizationSchema } from '../../lib/seo'

export default function PortfolioIndex() {
    const pageRef = useRef(null)
    useEditorialMotion(pageRef)

    return (
        <div ref={pageRef} className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="Our Work — Websites Built for Gujarat Businesses"
                ogEyebrow="Verified Client Work"
                description="Live client work by Tapas Devlabs, Himatnagar (Gujarat) — including the B2B industrial minerals catalogue for Amogh Supply, serving buyers across India and exports via Mundra/Kandla ports."
                keywords={[
                    'Tapas Devlabs portfolio',
                    'Amogh Supply website',
                    'B2B industrial website case study',
                    'website development portfolio Gujarat',
                    'best website designer Gujarat work',
                ]}
                jsonLd={[
                    organizationSchema(),
                    breadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'Work', path: '/portfolio' },
                    ]),
                    {
                        '@type': 'CollectionPage',
                        name: 'Selected Work — Tapas Devlabs',
                        url: `${SITE_URL}/portfolio`,
                        mainEntity: {
                            '@type': 'ItemList',
                            itemListElement: projects.map((p, idx) => ({
                                '@type': 'ListItem',
                                position: idx + 1,
                                url: `${SITE_URL}/portfolio/${p.slug}`,
                                name: `${p.title} — ${p.subtitle}`,
                            })),
                        },
                    },
                ]}
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="Selected Work"
                    title="Verified builds in production"
                    description="We only list real, live client engagements here — no fictional concepts, inflated metrics, or placeholder case studies."
                />

                <section className="pb-24">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-8">
                        {projects.map((p) => (
                            <article key={p.slug} data-reveal>
                                <SpotlightCard className="rounded-2xl">
                                    <div className="grid grid-cols-1 lg:grid-cols-12">
                                        <div className="lg:col-span-5 relative bg-[#111113] border-b lg:border-b-0 lg:border-r border-[var(--border)] p-8 sm:p-12 flex flex-col justify-between min-h-[300px] overflow-hidden">
                                            <div className="absolute inset-0 opacity-[0.16] pointer-events-none" style={{ background: 'repeating-linear-gradient(168deg, transparent 0 26px, rgba(255,255,255,0.55) 26px 27px, transparent 27px 44px, rgba(255,255,255,0.35) 44px 45px)' }} aria-hidden="true" />
                                            <span className="absolute -bottom-5 -right-2 font-display text-[7rem] font-bold leading-none text-transparent pointer-events-none select-none" style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.14)' }} aria-hidden="true">01</span>
                                            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#91919c]">
                                                <span>CASE 01</span>
                                                <span className="inline-flex items-center gap-1.5 text-[#f4f4f2]">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[#5b9bff]" />
                                                    Live · {p.year}
                                                </span>
                                            </div>
                                            <div className="my-6 bg-white rounded-xl p-8 sm:p-10 flex items-center justify-center shadow-lg">
                                                <img
                                                    data-parallax-media
                                                    src={p.logo}
                                                    alt={`${p.title} logo`}
                                                    className="max-h-32 w-auto object-contain transition-transform duration-500 ease-out hover:scale-[1.04]"
                                                />
                                            </div>
                                            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#91919c]">
                                                <span>{p.location}</span>
                                                <span>amoghsupply.com</span>
                                            </div>
                                        </div>

                                        <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                                            <div>
                                                <div className="flex flex-wrap items-center gap-3 mb-4">
                                                    <span className="eyebrow">{p.category}</span>
                                                    <span className="text-muted text-xs">·</span>
                                                    <span className="eyebrow">{p.location}</span>
                                                    <span className="text-muted text-xs">·</span>
                                                    <span className="eyebrow">{p.year}</span>
                                                </div>

                                                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text)] mb-3">
                                                    {p.title} — {p.subtitle}
                                                </h2>
                                                <p className="text-sm sm:text-base text-[var(--text-soft)] leading-relaxed mb-6">
                                                    {p.summary}
                                                </p>

                                                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[var(--border)] mb-6">
                                                    {p.specs.map((spec) => (
                                                        <div key={spec.label}>
                                                            <dt className="eyebrow mb-1">{spec.label}</dt>
                                                            <dd className="text-xs font-medium text-[var(--text)]">
                                                                {spec.value}
                                                            </dd>
                                                        </div>
                                                    ))}
                                                </dl>

                                                <div className="flex flex-wrap gap-2 mb-8">
                                                    {p.tags.map((t) => (
                                                        <span key={t} className="tag-pill">
                                                            {t}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-3.5">
                                                <Link
                                                    href={`/portfolio/${p.slug}`}
                                                    className="btn-primary px-5 py-2.5 rounded-md text-xs sm:text-sm"
                                                >
                                                    <span>Full case study</span>
                                                    <ArrowRight size={15} weight="regular" aria-hidden="true" />
                                                </Link>
                                                {p.liveUrl && (
                                                    <a
                                                        href={p.liveUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="btn-secondary px-5 py-2.5 rounded-md text-xs sm:text-sm"
                                                    >
                                                        <span>Visit live site</span>
                                                        <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </SpotlightCard>
                            </article>
                        ))}

                        <div
                            data-reveal
                            className="surface-muted rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                            <div>
                                <div className="eyebrow mb-1.5">Building next</div>
                                <p className="text-sm text-[var(--text-soft)]">
                                    We keep our public archive strictly limited to shipped client work.
                                    Have a project in mind?
                                </p>
                            </div>
                            <Link
                                href="/contact"
                                className="btn-primary px-5 py-2.5 rounded-md text-xs sm:text-sm shrink-0"
                            >
                                <span>Start a project</span>
                                <ArrowRight size={14} weight="regular" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
