import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react'

import Header from '../components/Header'
import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import FounderAvatar from '../components/FounderAvatar'
import SpotlightCard from '../components/SpotlightCard'
import SEO from '../components/SEO'
import { useEditorialMotion } from '../components/MotionPrimitives'
import { team, values } from '../data/team'
import { SITE_URL, breadcrumbSchema, organizationSchema } from '../lib/seo'

export default function About() {
    const pageRef = useRef(null)
    useEditorialMotion(pageRef)

    return (
        <div ref={pageRef} className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="About — Two-Founder Web Studio in Himatnagar, Gujarat"
                ogEyebrow="Studio · Himatnagar, Gujarat"
                description="Tapas Devlabs is a two-founder web development studio in Himatnagar, Gujarat led by Aayushya Panchal and Janmey Pandya — building affordable, fast websites for businesses across Ahmedabad, Surat, Vadodara, Rajkot and all Gujarat."
                keywords={[
                    'about Tapas Devlabs',
                    'Aayushya Panchal',
                    'Janmey Pandya',
                    'web studio Himatnagar',
                ]}
                jsonLd={[
                    organizationSchema(),
                    breadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'About', path: '/about' },
                    ]),
                    {
                        '@type': 'AboutPage',
                        name: 'About Tapas Devlabs',
                        url: `${SITE_URL}/about`,
                        mainEntity: { '@id': `${SITE_URL}/#organization` },
                    },
                ]}
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="About"
                    title="A two-founder web studio in Himatnagar"
                    description="Tapas Devlabs is run directly by Aayushya Panchal and Janmey Pandya. We keep our team small so the people scoping your project are the people building it."
                />

                {/* Studio Editorial Frame */}
                <section className="pb-16">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6">
                        <figure data-reveal>
                            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                                <Image
                                    data-parallax-media
                                    src="/images/studio-workspace.jpg"
                                    alt="Minimalist studio desk with silver laptop, mechanical keyboard, and linen notebook in morning daylight"
                                    fill
                                    priority
                                    sizes="(max-width: 1200px) 100vw, 1152px"
                                    className="object-cover scale-[1.05]"
                                />
                            </div>
                            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 eyebrow">
                                <span>Tapas Devlabs Workspace · Himatnagar, Gujarat</span>
                                <span>Founded 2026</span>
                            </figcaption>
                        </figure>
                    </div>
                </section>

                {/* Story */}
                <section className="pb-20">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
                        <div className="lg:col-span-4">
                            <div className="eyebrow">Studio Note</div>
                        </div>
                        <div
                            data-reveal
                            className="lg:col-span-8 space-y-5 text-base sm:text-lg text-[var(--text-soft)] leading-relaxed max-w-2xl"
                        >
                            <p>
                                We started Tapas Devlabs in 2026 in Himatnagar, Gujarat with a simple
                                goal: build web products that feel dependable, fast, and honest — without
                                bloated agency layers or generic templates.
                            </p>
                            <p>
                                Aayushya handles full-stack Next.js architecture, frontend motion, and
                                deployment engineering. Janmey leads product strategy, information
                                hierarchy, and client collaboration.
                            </p>
                            <p>
                                Whether we are building an industrial B2B catalog like{' '}
                                <Link
                                    href="/portfolio/amogh-supply"
                                    className="text-[var(--text)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--text)]"
                                >
                                    Amogh Supply
                                </Link>{' '}
                                or a custom commerce build, every engagement runs on clear weekly
                                milestones and ends with 100% repository and asset ownership handed over
                                to the client.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Co-founders */}
                <section className="section-pad bg-[var(--bg-2)] border-y border-[var(--border)]">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6">
                        <SectionHeader eyebrow="Leadership" title="The co-founders" />
                        <div data-stagger-group className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {team.map((m) => (
                                <div key={m.name} data-stagger-item>
                                    <SpotlightCard className="rounded-xl p-7 h-full">
                                        <div className="flex items-start gap-5">
                                            <FounderAvatar initials={m.initials} size={64} name={m.name} />
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-display text-lg font-semibold text-[var(--text)]">
                                                    {m.name}
                                                </h3>
                                                <div className="eyebrow mt-1 mb-3">{m.role}</div>
                                                <p className="text-sm text-muted leading-relaxed">{m.bio}</p>
                                                {m.github && (
                                                    <div className="mt-4">
                                                        <a
                                                            href={m.github}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--text)]"
                                                        >
                                                            <span>GitHub</span>
                                                            <ArrowUpRight size={12} weight="regular" aria-hidden="true" />
                                                        </a>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </SpotlightCard>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Principles */}
                <section className="section-pad">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6">
                        <SectionHeader eyebrow="Principles" title="How we make decisions" />
                        <div data-stagger-group className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {values.map((v) => (
                                <div key={v.title} data-stagger-item>
                                    <SpotlightCard className="rounded-xl p-7 h-full">
                                        <div className="eyebrow mb-4">{v.code}</div>
                                        <h3 className="font-display text-base font-semibold text-[var(--text)] mb-2">
                                            {v.title}
                                        </h3>
                                        <p className="text-sm text-muted leading-relaxed">{v.desc}</p>
                                    </SpotlightCard>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="section-pad bg-[var(--bg-2)] border-t border-[var(--border)]">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div>
                            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text)]">
                                Want to work together?
                            </h2>
                            <p className="text-sm text-muted mt-2 max-w-lg">
                                Share what you are planning and we will respond within one business day.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Link href="/contact" className="btn-primary px-6 py-3 rounded-md text-sm">
                                <span>Start a project</span>
                                <ArrowRight size={15} weight="regular" aria-hidden="true" />
                            </Link>
                            <Link href="/portfolio" className="btn-secondary px-6 py-3 rounded-md text-sm">
                                <span>See our work</span>
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
