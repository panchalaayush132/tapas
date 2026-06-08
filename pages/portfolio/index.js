import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'

import Header from '../../components/Header'
import Footer from '../../components/Footer'
import PageHero from '../../components/PageHero'
import ProjectLogo from '../../components/ProjectLogo'
import SEO from '../../components/SEO'
import { projects } from '../../data/portfolio'

const categories = ['All', 'Web Application', 'E-commerce', 'OTT & Streaming', 'Marketing']

export default function PortfolioIndex() {
    const [filter, setFilter] = useState('All')

    const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

    return (
        <div className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="Work"
                description="Selected case studies: headless e-commerce, OTT streaming, B2B SaaS dashboards, and high-performance marketing sites. Plus several projects under NDA."
                keywords={['web development portfolio', 'portfolio case studies Himatnagar', 'website design case studies', 'Next.js project showcase']}
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="Selected work"
                    title="Projects we are proud of"
                    description="A mix of e-commerce, OTT, SaaS, and corporate builds. Click any project to see the full case study."
                />

                <section className="pb-20">
                    <div className="max-w-6xl mx-auto px-4">
                        <div className="flex flex-wrap items-center gap-2 mb-10">
                            {categories.map((c) => (
                                <button
                                    key={c}
                                    onClick={() => setFilter(c)}
                                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                                        filter === c
                                            ? 'bg-accent text-white shadow-[0_0_18px_rgba(124,92,255,0.3)]'
                                            : 'glass-card text-muted hover:text-[var(--text)]'
                                    }`}
                                >
                                    {c}
                                </button>
                            ))}
                            <span className="ml-auto text-xs text-muted font-mono">
                                {filtered.length} project{filtered.length !== 1 ? 's' : ''}
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filtered.map((p, i) => (
                                <motion.div
                                    key={p.slug}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: i * 0.05 }}
                                >
                                    <Link
                                        href={`/portfolio/${p.slug}`}
                                        className="group glass-card glow-hover rounded-2xl overflow-hidden block"
                                    >
                                        <div
                                            className="aspect-[16/9] relative overflow-hidden"
                                            style={{ background: p.cover }}
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                                            <div className="absolute top-4 left-4">
                                                <ProjectLogo
                                                    monogram={p.monogram}
                                                    accent={p.accent}
                                                    size={64}
                                                />
                                            </div>
                                            <div className="absolute top-4 right-4">
                                                <span className="badge bg-white/95 text-black border-0">
                                                    {p.category}
                                                </span>
                                            </div>
                                            <div className="absolute bottom-4 right-4 text-white/90 text-xs font-mono">
                                                {p.year}
                                            </div>
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <span className="px-4 py-2 rounded-full bg-white/95 text-black text-xs font-bold">
                                                    View case study →
                                                </span>
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <h3 className="text-lg font-bold text-[var(--text)] mb-1 group-hover:text-accent transition-colors">
                                                {p.title}
                                            </h3>
                                            <p className="text-sm text-muted leading-relaxed line-clamp-2 mb-4">
                                                {p.summary}
                                            </p>
                                            <div className="flex flex-wrap gap-1.5">
                                                {p.tags.map((t) => (
                                                    <span
                                                        key={t}
                                                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--card-border)] text-muted"
                                                    >
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        {filtered.length === 0 && (
                            <div className="text-center py-20 text-muted">No projects in this category yet.</div>
                        )}

                        <div className="mt-12 glass-card rounded-2xl p-6 md:p-8 text-center">
                            <div className="text-xs uppercase tracking-widest font-bold text-accent mb-2">
                                More under NDA
                            </div>
                            <p className="text-sm md:text-base text-[var(--text-soft)] leading-relaxed max-w-2xl mx-auto">
                                Several additional client projects (fintech, healthcare, enterprise SaaS) are
                                protected by NDAs and cannot be shown publicly. Reach out and we will share
                                relevant work in private.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="section-pad bg-[var(--bg-2)] border-t border-[var(--card-border)]">
                    <div className="max-w-3xl mx-auto px-4 text-center">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--text)] tracking-tight">
                            Want to be the next case study?
                        </h2>
                        <p className="text-muted mt-4">
                            We have slots open for 2026. Tell us about your project and we will tell you whether we
                            are the right team for it.
                        </p>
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
