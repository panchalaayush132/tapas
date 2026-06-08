import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

import Header from '../../components/Header'
import Footer from '../../components/Footer'
import PageHero from '../../components/PageHero'
import SectionHeader from '../../components/SectionHeader'
import SEO from '../../components/SEO'
import { posts } from '../../data/blog'

const categories = ['All', 'Performance', 'E-commerce', 'OTT', 'Design', 'Engineering', 'Studio']

export default function BlogIndex() {
    const [filter, setFilter] = useState('All')

    const filtered = filter === 'All' ? posts : posts.filter((p) => p.category === filter)
    const [featured, ...rest] = filtered

    return (
        <div className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="Insights"
                description="Notes on web performance, headless e-commerce architecture, OTT video streaming, and the engineering decisions behind modern web products by Tapas Devlabs."
                keywords={['web engineering blog', 'Next.js developer blog', 'web performance tips', 'ecommerce insights']}
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="Insights"
                    title="Notes from the studio"
                    description="Writing about web performance, e-commerce architecture, OTT streaming, and the engineering decisions behind modern web products."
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
                                {filtered.length} post{filtered.length !== 1 ? 's' : ''}
                            </span>
                        </div>

                        {featured && (
                            <Link
                                href={`/blog/${featured.slug}`}
                                className="group block mb-10 glass-card glow-hover rounded-2xl overflow-hidden"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2">
                                    <div
                                        className="aspect-[16/10] md:aspect-auto relative"
                                        style={{ background: featured.cover }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-tr from-black/30 to-transparent" />
                                        <div className="absolute top-4 left-4">
                                            <span className="badge bg-white/95 text-black border-0">Featured</span>
                                        </div>
                                    </div>
                                    <div className="p-6 md:p-10 flex flex-col justify-center">
                                        <div className="flex items-center gap-2 mb-3 text-xs text-muted">
                                            <span className="text-accent font-semibold uppercase tracking-wider">{featured.category}</span>
                                            <span>·</span>
                                            <span>{new Date(featured.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                            <span>·</span>
                                            <span>{featured.readingMinutes} min read</span>
                                        </div>
                                        <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--text)] tracking-tight mb-3 group-hover:text-accent transition-colors">
                                            {featured.title}
                                        </h2>
                                        <p className="text-muted text-sm leading-relaxed">{featured.excerpt}</p>
                                    </div>
                                </div>
                            </Link>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {rest.map((p, i) => (
                                <motion.div
                                    key={p.slug}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: i * 0.04 }}
                                >
                                    <Link
                                        href={`/blog/${p.slug}`}
                                        className="group glass-card glow-hover rounded-2xl overflow-hidden block h-full"
                                    >
                                        <div
                                            className="aspect-[16/9] relative"
                                            style={{ background: p.cover }}
                                        >
                                            <div className="absolute top-3 left-3">
                                                <span className="badge bg-white/90 text-black border-0">{p.category}</span>
                                            </div>
                                        </div>
                                        <div className="p-5">
                                            <div className="flex items-center gap-2 mb-2 text-[10px] text-muted">
                                                <span>{new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                                <span>·</span>
                                                <span>{p.readingMinutes} min</span>
                                            </div>
                                            <h3 className="text-base font-bold text-[var(--text)] mb-2 group-hover:text-accent transition-colors line-clamp-2">
                                                {p.title}
                                            </h3>
                                            <p className="text-xs text-muted leading-relaxed line-clamp-2">{p.excerpt}</p>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        {filtered.length === 0 && (
                            <div className="text-center py-20 text-muted">No posts in this category yet.</div>
                        )}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
