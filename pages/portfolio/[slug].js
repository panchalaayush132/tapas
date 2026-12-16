import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from '@phosphor-icons/react'

import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Breadcrumbs from '../../components/Breadcrumbs'
import SEO from '../../components/SEO'
import { useEditorialMotion } from '../../components/MotionPrimitives'
import { projects, getProject } from '../../data/portfolio'
import { SITE_URL, breadcrumbSchema, organizationSchema } from '../../lib/seo'

export default function ProjectDetail({ project }) {
    const router = useRouter()
    const pageRef = useRef(null)
    useEditorialMotion(pageRef, [project?.slug])

    if (router.isFallback || !project) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] text-[var(--text)]">
                <div className="text-sm text-muted">Loading…</div>
            </div>
        )
    }

    return (
        <div ref={pageRef} className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title={`${project.title} — ${project.subtitle}`}
                ogEyebrow={`Case Study · ${project.category}`}
                description={project.summary}
                keywords={[
                    `${project.title} case study`,
                    `${project.title} website`,
                    `${project.category} Next.js build`,
                ]}
                jsonLd={[
                    organizationSchema(),
                    breadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'Work', path: '/portfolio' },
                        { name: project.title, path: `/portfolio/${project.slug}` },
                    ]),
                    {
                        '@type': 'CreativeWork',
                        name: `${project.title} — ${project.subtitle}`,
                        description: project.summary,
                        url: `${SITE_URL}/portfolio/${project.slug}`,
                        datePublished: project.year,
                        creator: { '@id': `${SITE_URL}/#organization` },
                        about: {
                            '@type': 'Organization',
                            name: project.client,
                            url: project.liveUrl,
                        },
                        keywords: project.tags.join(', '),
                    },
                ]}
            />
            <Header />

            <main>
                <article>
                    <section className="pt-32 pb-12 md:pt-40 md:pb-16">
                        <div className="max-w-5xl mx-auto px-5 sm:px-6">
                            <Breadcrumbs
                                items={[
                                    { name: 'Home', path: '/' },
                                    { name: 'Work', path: '/portfolio' },
                                    { name: project.title, path: `/portfolio/${project.slug}` },
                                ]}
                            />
                            <Link
                                href="/portfolio"
                                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted hover:text-[var(--text)] transition-colors mb-8"
                            >
                                <ArrowLeft size={14} weight="regular" aria-hidden="true" />
                                <span>All work</span>
                            </Link>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                                <div className="lg:col-span-8">
                                    <div data-hero-fade className="flex flex-wrap items-center gap-3 mb-4">
                                        <span className="eyebrow">{project.category}</span>
                                        <span className="text-muted text-xs">·</span>
                                        <span className="eyebrow">{project.year}</span>
                                    </div>

                                    <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--text)] overflow-hidden">
                                        <span data-hero-line className="block">
                                            {project.title}
                                        </span>
                                    </h1>

                                    <p
                                        data-hero-fade
                                        className="text-base sm:text-lg text-[var(--text-soft)] mt-5 leading-relaxed max-w-2xl"
                                    >
                                        {project.summary}
                                    </p>

                                    {project.liveUrl && (
                                        <div data-hero-fade className="mt-7">
                                            <a
                                                href={project.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn-primary px-5 py-2.5 rounded-md text-sm"
                                            >
                                                <span>Visit {project.liveUrl.replace(/^https?:\/\//, '')}</span>
                                                <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
                                            </a>
                                        </div>
                                    )}
                                </div>

                                <div data-hero-fade className="lg:col-span-4">
                                    <div className="bg-white border border-[var(--border)] rounded-xl p-8 flex items-center justify-center">
                                        <img
                                            src={project.logo}
                                            alt={`${project.title} logo`}
                                            className="max-h-28 w-auto object-contain"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div data-rule className="hairline mt-12 mb-8" />

                            <dl
                                data-stagger-group
                                className="grid grid-cols-2 sm:grid-cols-4 gap-6"
                            >
                                {project.specs.map((m) => (
                                    <div key={m.label} data-stagger-item>
                                        <dt className="eyebrow mb-1.5">{m.label}</dt>
                                        <dd className="text-sm font-medium text-[var(--text)]">{m.value}</dd>
                                    </div>
                                ))}
                            </dl>

                            {project.coverImage && (
                                <figure data-reveal className="mt-10">
                                    <div className="relative aspect-[3/2] w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                                        <Image
                                            data-parallax-media
                                            src={project.coverImage}
                                            alt={project.coverAlt || project.title}
                                            fill
                                            priority
                                            sizes="(max-width: 1024px) 100vw, 960px"
                                            className="object-cover scale-[1.05]"
                                        />
                                    </div>
                                    <figcaption className="mt-3 eyebrow">
                                        {project.client} · {project.location} — Industrial mineral export catalog
                                    </figcaption>
                                </figure>
                            )}
                        </div>
                    </section>

                    <section className="py-12 md:py-16 border-t border-[var(--border)] bg-[var(--bg-2)]">
                        <div className="max-w-3xl mx-auto px-5 sm:px-6 space-y-12">
                            <div data-reveal>
                                <h2 className="eyebrow mb-3">01 · Context & Need</h2>
                                <p className="text-base sm:text-lg text-[var(--text-soft)] leading-relaxed">
                                    {project.problem}
                                </p>
                            </div>

                            <div data-reveal>
                                <h2 className="eyebrow mb-3">02 · Approach & Engineering</h2>
                                <p className="text-base sm:text-lg text-[var(--text-soft)] leading-relaxed">
                                    {project.solution}
                                </p>
                            </div>

                            <div data-reveal>
                                <h2 className="eyebrow mb-3">03 · Delivery</h2>
                                <p className="text-base sm:text-lg text-[var(--text-soft)] leading-relaxed">
                                    {project.outcome}
                                </p>
                            </div>

                            <div data-rule className="hairline" />

                            <div data-reveal>
                                <h3 className="eyebrow mb-4">Stack</h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((t) => (
                                        <span key={t} className="tag-pill">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {project.deliverables && project.deliverables.length > 0 && (
                                <div data-reveal>
                                    <h3 className="eyebrow mb-4">Deliverables</h3>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {project.deliverables.map((d) => (
                                            <li
                                                key={d}
                                                className="flex items-start gap-2.5 text-sm text-[var(--text-soft)]"
                                            >
                                                <Check
                                                    size={16}
                                                    weight="regular"
                                                    aria-hidden="true"
                                                    className="text-[var(--text)] mt-0.5 shrink-0"
                                                />
                                                <span>{d}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </section>
                </article>

                <section className="section-pad border-t border-[var(--border)]">
                    <div className="max-w-3xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div>
                            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text)]">
                                Building something similar?
                            </h2>
                            <p className="text-sm text-muted mt-2">
                                Share your requirements and we will reply within one business day.
                            </p>
                        </div>
                        <Link
                            href="/contact"
                            className="btn-primary px-6 py-3 rounded-md text-sm shrink-0"
                        >
                            <span>Start a project</span>
                            <ArrowRight size={15} weight="regular" aria-hidden="true" />
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}

export async function getStaticPaths() {
    return {
        paths: projects.map((p) => ({ params: { slug: p.slug } })),
        fallback: false,
    }
}

export async function getStaticProps({ params }) {
    const project = getProject(params.slug)
    if (!project) return { notFound: true }
    return { props: { project } }
}
