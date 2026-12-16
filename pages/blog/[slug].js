import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { ArrowLeft } from '@phosphor-icons/react'

import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Breadcrumbs from '../../components/Breadcrumbs'
import SEO from '../../components/SEO'
import { useEditorialMotion } from '../../components/MotionPrimitives'
import { posts, getPost } from '../../data/blog'
import { SITE_URL, breadcrumbSchema, buildOgUrl, organizationSchema } from '../../lib/seo'

export default function BlogPost({ post, related }) {
    const router = useRouter()
    const [progress, setProgress] = useState(0)
    const pageRef = useRef(null)
    useEditorialMotion(pageRef, [post?.slug])

    useEffect(() => {
        if (typeof window === 'undefined') return
        const onScroll = () => {
            const article = document.getElementById('article-content')
            if (!article) return
            const rect = article.getBoundingClientRect()
            const total = rect.height - window.innerHeight
            const scrolled = Math.max(0, -rect.top)
            const pct = total > 0 ? Math.min(scrolled / total, 1) : 0
            setProgress(pct)
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        onScroll()
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    if (router.isFallback || !post) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] text-[var(--text)]">
                <div className="text-sm text-muted">Loading…</div>
            </div>
        )
    }

    const publishedIso = new Date(post.date).toISOString()
    const wordCount = post.body
        .map((b) => (b.text ? b.text : Array.isArray(b.items) ? b.items.join(' ') : ''))
        .join(' ')
        .trim()
        .split(/\s+/).length

    return (
        <div ref={pageRef} className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title={post.title}
                ogEyebrow={`Notes · ${post.category}`}
                description={post.excerpt}
                type="article"
                keywords={post.tags || []}
                article={{
                    publishedTime: publishedIso,
                    modifiedTime: publishedIso,
                    author: post.author || 'Aayushya Panchal',
                    section: post.category,
                }}
                jsonLd={[
                    organizationSchema(),
                    breadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'Notes', path: '/blog' },
                        { name: post.title, path: `/blog/${post.slug}` },
                    ]),
                    {
                        '@type': 'BlogPosting',
                        headline: post.title,
                        description: post.excerpt,
                        image: buildOgUrl({
                            title: post.title,
                            eyebrow: `Notes · ${post.category}`,
                        }),
                        datePublished: publishedIso,
                        dateModified: publishedIso,
                        articleSection: post.category,
                        keywords: (post.tags || []).join(', '),
                        wordCount,
                        author: {
                            '@type': 'Person',
                            name: post.author || 'Aayushya Panchal',
                        },
                        publisher: { '@id': `${SITE_URL}/#organization` },
                        mainEntityOfPage: {
                            '@type': 'WebPage',
                            '@id': `${SITE_URL}/blog/${post.slug}`,
                        },
                    },
                ]}
            />

            <div
                className="fixed top-0 left-0 h-[2px] bg-[var(--signal)] z-[60]"
                style={{ width: `${progress * 100}%` }}
                aria-hidden="true"
            />

            <Header />

            <main>
                <article>
                    <header className="pt-32 pb-10 md:pt-40 md:pb-12">
                        <div className="max-w-3xl mx-auto px-5 sm:px-6">
                            <Breadcrumbs
                                items={[
                                    { name: 'Home', path: '/' },
                                    { name: 'Notes', path: '/blog' },
                                    { name: post.title, path: `/blog/${post.slug}` },
                                ]}
                            />
                            <Link
                                href="/blog"
                                className="inline-flex items-center gap-1.5 eyebrow hover:text-[var(--text)] transition-colors mb-8"
                            >
                                <ArrowLeft size={14} weight="regular" aria-hidden="true" />
                                <span>All notes</span>
                            </Link>

                            <div className="flex flex-wrap items-center gap-2.5 mb-4 eyebrow">
                                <span>{post.category}</span>
                                <span>·</span>
                                <span>
                                    {new Date(post.date).toLocaleDateString('en-US', {
                                        month: 'long',
                                        day: 'numeric',
                                        year: 'numeric',
                                    })}
                                </span>
                                <span>·</span>
                                <span>{post.readingMinutes} min read</span>
                            </div>

                            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[var(--text)] overflow-hidden">
                                <span data-hero-line className="block">
                                    {post.title}
                                </span>
                            </h1>

                            <p data-hero-fade className="text-base sm:text-lg text-muted mt-5 leading-relaxed">
                                {post.excerpt}
                            </p>

                            <div data-hero-fade className="mt-6 text-xs font-mono text-[var(--text-soft)]">
                                By {post.author}
                            </div>

                            {post.coverImage && (
                                <div data-reveal className="mt-8 relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                                    <Image
                                        data-parallax-media
                                        src={post.coverImage}
                                        alt={post.coverAlt || post.title}
                                        fill
                                        priority
                                        sizes="(max-width: 768px) 100vw, 768px"
                                        className="object-cover scale-[1.04]"
                                    />
                                </div>
                            )}

                            <div data-rule className="hairline mt-10" />
                        </div>
                    </header>

                    <div id="article-content" className="prose-editorial max-w-3xl mx-auto px-5 sm:px-6 pb-20">
                        {post.body.map((block, i) => {
                            if (block.type === 'h2') return <h2 key={i}>{block.text}</h2>
                            if (block.type === 'h3') return <h3 key={i}>{block.text}</h3>
                            if (block.type === 'p') return <p key={i}>{block.text}</p>
                            if (block.type === 'ul') {
                                return (
                                    <ul key={i}>
                                        {block.items.map((it, j) => (
                                            <li key={j}>{it}</li>
                                        ))}
                                    </ul>
                                )
                            }
                            if (block.type === 'quote') return <blockquote key={i}>{block.text}</blockquote>
                            return null
                        })}

                        {post.tags && post.tags.length > 0 && (
                            <div className="mt-12 pt-8 border-t border-[var(--border)] flex flex-wrap gap-2">
                                {post.tags.map((t) => (
                                    <span key={t} className="tag-pill">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {related && related.length > 0 && (
                        <section className="border-t border-[var(--border)] bg-[var(--bg-2)] py-14">
                            <div className="max-w-3xl mx-auto px-5 sm:px-6">
                                <h3 className="eyebrow mb-6">More notes</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    {related.map((r) => (
                                        <Link
                                            key={r.slug}
                                            href={`/blog/${r.slug}`}
                                            className="surface-card surface-card-interactive rounded-xl p-5 block"
                                        >
                                            <div className="eyebrow mb-2">{r.category}</div>
                                            <h4 className="font-display text-base font-semibold text-[var(--text)] leading-snug">
                                                {r.title}
                                            </h4>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </section>
                    )}
                </article>
            </main>

            <Footer />
        </div>
    )
}

export async function getStaticPaths() {
    return {
        paths: posts.map((p) => ({ params: { slug: p.slug } })),
        fallback: false,
    }
}

export async function getStaticProps({ params }) {
    const post = getPost(params.slug)
    if (!post) return { notFound: true }
    const related = posts.filter((p) => p.slug !== params.slug).slice(0, 2)
    return { props: { post, related } }
}
