import Link from 'next/link'
import { useRouter } from 'next/router'
import { motion } from 'framer-motion'

import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ProjectLogo from '../../components/ProjectLogo'
import SEO from '../../components/SEO'
import { projects, getProject } from '../../data/portfolio'

export default function ProjectDetail({ project, nextProject }) {
    const router = useRouter()
    if (router.isFallback || !project) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] text-[var(--text)]">
                <div className="text-muted">Loading…</div>
            </div>
        )
    }

    return (
        <div className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title={project.title}
                description={project.summary}
                keywords={[
                    `${project.title} case study`,
                    `${project.category} developer`,
                    `${project.title} Tapas Devlabs`,
                    'web development case study Himatnagar'
                ]}
            />
            <Header />

            <main>
                <article>
                    {/* Cover */}
                    <div className="relative pt-28 pb-12">
                        <div
                            className="absolute inset-0 opacity-30"
                            style={{ background: project.cover }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--bg)]" />
                        <div className="max-w-5xl mx-auto px-4 relative z-10">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <Link
                                    href="/portfolio"
                                    className="text-xs text-muted hover:text-accent transition-colors inline-flex items-center gap-1 mb-6"
                                >
                                    ← All work
                                </Link>
                                <div className="flex flex-wrap items-center gap-4 mb-6">
                                    <ProjectLogo
                                        monogram={project.monogram}
                                        accent={project.accent}
                                        size={80}
                                    />
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="badge">{project.category}</span>
                                        <span className="text-xs text-muted font-mono">{project.year}</span>
                                        <span className="text-xs text-muted">·</span>
                                        <span className="text-xs text-muted">{project.client}</span>
                                    </div>
                                </div>
                                <h1 className="text-4xl md:text-6xl font-extrabold text-[var(--text)] tracking-tight leading-[1.05] mb-5">
                                    {project.title}
                                </h1>
                                <p className="text-base md:text-lg text-muted max-w-2xl leading-relaxed">
                                    {project.summary}
                                </p>
                            </motion.div>
                        </div>
                    </div>

                    {/* Metrics strip */}
                    <section className="py-10 border-y border-[var(--card-border)]">
                        <div className="max-w-5xl mx-auto px-4">
                            <div className="grid grid-cols-3 gap-6">
                                {project.metrics.map((m) => (
                                    <div key={m.label} className="text-center">
                                        <div className="text-2xl md:text-4xl font-black text-gradient">{m.value}</div>
                                        <div className="text-xs md:text-sm text-muted mt-2 uppercase tracking-wider font-semibold">
                                            {m.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Case study body */}
                    <section className="section-pad">
                        <div className="max-w-3xl mx-auto px-4 space-y-12">
                            <div>
                                <h2 className="text-xs uppercase tracking-widest font-bold text-accent mb-3">The challenge</h2>
                                <p className="text-lg text-[var(--text-soft)] leading-relaxed">{project.problem}</p>
                            </div>
                            <div>
                                <h2 className="text-xs uppercase tracking-widest font-bold text-accent mb-3">What we built</h2>
                                <p className="text-lg text-[var(--text-soft)] leading-relaxed">{project.solution}</p>
                            </div>
                            <div>
                                <h2 className="text-xs uppercase tracking-widest font-bold text-accent mb-3">The outcome</h2>
                                <p className="text-lg text-[var(--text-soft)] leading-relaxed">{project.outcome}</p>
                            </div>

                            <div>
                                <h3 className="text-xs uppercase tracking-widest font-bold text-[var(--text)] mb-4">
                                    Stack
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((t) => (
                                        <span
                                            key={t}
                                            className="text-xs font-mono px-3 py-1.5 rounded-md glass-card"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {project.deliverables && project.deliverables.length > 0 && (
                                <div>
                                    <h3 className="text-xs uppercase tracking-widest font-bold text-[var(--text)] mb-4">
                                        Deliverables
                                    </h3>
                                    <ul className="space-y-3">
                                        {project.deliverables.map((d) => (
                                            <li
                                                key={d}
                                                className="flex items-start gap-3 text-sm text-[var(--text-soft)]"
                                            >
                                                <svg
                                                    className="w-4 h-4 text-cyanGlow mt-0.5 shrink-0"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth={2.5}
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M5 13l4 4L19 7"
                                                    />
                                                </svg>
                                                <span>{d}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Next project */}
                    {nextProject && (
                        <section className="border-t border-[var(--card-border)]">
                            <Link
                                href={`/portfolio/${nextProject.slug}`}
                                className="group block relative overflow-hidden"
                            >
                                <div
                                    className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity"
                                    style={{ background: nextProject.cover }}
                                />
                                <div className="max-w-5xl mx-auto px-4 py-20 relative z-10">
                                    <div className="text-xs uppercase tracking-widest text-accent font-bold mb-3">
                                        Next case study
                                    </div>
                                    <h3 className="text-3xl md:text-5xl font-extrabold text-[var(--text)] tracking-tight group-hover:text-accent transition-colors">
                                        {nextProject.title} →
                                    </h3>
                                    <p className="text-muted mt-3 max-w-2xl">{nextProject.summary}</p>
                                </div>
                            </Link>
                        </section>
                    )}
                </article>

                <section className="section-pad">
                    <div className="max-w-3xl mx-auto px-4 text-center">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--text)] tracking-tight">
                            Have a project like this in mind?
                        </h2>
                        <p className="text-muted mt-4">Tell us what you are building. We respond within one business day.</p>
                        <Link
                            href="/contact"
                            className="mt-8 inline-block btn-premium px-7 py-3.5 rounded-xl text-sm font-bold"
                        >
                            Start a project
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
    const idx = projects.findIndex((p) => p.slug === params.slug)
    const nextProject = projects[(idx + 1) % projects.length]
    return { props: { project, nextProject } }
}
