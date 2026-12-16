import { useState, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from '@phosphor-icons/react'

import Header from '../../components/Header'
import Footer from '../../components/Footer'
import PageHero from '../../components/PageHero'
import SEO from '../../components/SEO'
import { useEditorialMotion } from '../../components/MotionPrimitives'
import { posts } from '../../data/blog'
import { SITE_URL, breadcrumbSchema, organizationSchema } from '../../lib/seo'

const categories = ['All', 'Performance', 'Architecture', 'Studio']

export default function BlogIndex() {
    const [filter, setFilter] = useState('All')
    const pageRef = useRef(null)
    useEditorialMotion(pageRef, [filter])

    const filtered = filter === 'All' ? posts : posts.filter((p) => p.category === filter)

    return (
        <div ref={pageRef} className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="Notes — Website Guides for Gujarat Businesses"
                ogEyebrow="Engineering & Studio Notes"
                description="Practical guides from Tapas Devlabs, Himatnagar (Gujarat): website cost in Gujarat 2026, B2B website design for Morbi, Surat and Ankleshwar industries, Core Web Vitals and transparent pricing."
                jsonLd={[
                    organizationSchema(),
                    breadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'Notes', path: '/blog' },
                    ]),
                    {
                        '@type': 'Blog',
                        name: 'Tapas Devlabs Notes',
                        url: `${SITE_URL}/blog`,
                        publisher: { '@id': `${SITE_URL}/#organization` },
                        blogPost: posts.map((p) => ({
                            '@type': 'BlogPosting',
                            headline: p.title,
                            url: `${SITE_URL}/blog/${p.slug}`,
                            datePublished: new Date(p.date).toISOString(),
                        })),
                    },
                ]}
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="Notes"
                    title="Notes from the studio"
                    description="Short technical notes on performance, B2B web architecture, and how we scope software builds."
                />

                <section className="pb-24">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6">
                        <div className="flex flex-wrap items-center gap-2 mb-10">
                            {categories.map((c) => (
                                <button
                                    key={c}
                                    type="button"
                                    onClick={() => setFilter(c)}
                                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors border ${
                                        filter === c
                                            ? 'bg-[var(--accent)] text-[var(--accent-fg)] border-[var(--accent)]'
                                            : 'bg-transparent text-muted border-[var(--border)] hover:text-[var(--text)]'
                                    }`}
                                >
                                    {c}
                                </button>
                            ))}
                            <span className="ml-auto eyebrow">
                                {filtered.length} {filtered.length === 1 ? 'note' : 'notes'}
                            </span>
                        </div>

                        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                            {filtered.map((p) => (
                                <Link
                                    key={p.slug}
                                    href={`/blog/${p.slug}`}
                                    className="group py-8 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-center hover:bg-[var(--bg-2)]/60 transition-colors px-2 -mx-2 rounded-lg"
                                >
                                    {p.coverImage && (
                                        <div className="md:col-span-3">
                                            <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                                                <Image
                                                    src={p.coverImage}
                                                    alt={p.coverAlt || p.title}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 240px"
                                                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                                                />
                                            </div>
                                        </div>
                                    )}

                                    <div className="md:col-span-2 flex flex-col gap-1">
                                        <span className="eyebrow">{p.category}</span>
                                        <span className="text-xs font-mono text-muted">
                                            {new Date(p.date).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric',
                                            })}{' '}
                                            · {p.readingMinutes} min
                                        </span>
                                    </div>

                                    <div className="md:col-span-5">
                                        <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text)] mb-2">
                                            {p.title}
                                        </h2>
                                        <p className="text-sm text-muted leading-relaxed">{p.excerpt}</p>
                                    </div>

                                    <div className="md:col-span-2 flex md:justify-end items-center text-xs font-medium text-[var(--text)]">
                                        <span className="inline-flex items-center gap-1.5">
                                            <span>Read</span>
                                            <ArrowRight
                                                size={14}
                                                weight="regular"
                                                aria-hidden="true"
                                                className="transition-transform duration-200 group-hover:translate-x-1"
                                            />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {filtered.length === 0 && (
                            <div className="text-center py-16 text-sm text-muted">
                                No notes in this category.
                            </div>
                        )}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
