import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { motion } from 'framer-motion'

import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEO from '../../components/SEO'
import { posts, getPost } from '../../data/blog'

export default function BlogPost({ post, related }) {
    const router = useRouter()
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        if (typeof window === 'undefined') return
        const onScroll = () => {
            const h = document.documentElement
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
                <div className="text-muted">Loading…</div>
            </div>
        )
    }

    return (
        <div className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title={post.title}
                description={post.excerpt}
                type="article"
                keywords={[
                    `${post.category} engineering`,
                    post.title,
                    `${post.slug}`,
                    'Tapas Devlabs blog'
                ]}
                jsonLd={{
                    '@context': 'https://schema.org',
                    '@type': 'BlogPosting',
                    headline: post.title,
                    description: post.excerpt,
                    datePublished: new Date(post.date).toISOString(),
                    author: {
                        '@type': 'Person',
                        name: post.author || 'Aayushya Panchal',
                    },
                    publisher: {
                        '@type': 'Organization',
                        name: 'Tapas Devlabs',
                        logo: {
                            '@type': 'ImageObject',
                            url: 'https://tapasdevlabs.com/logo.png',
                        },
                    },
                    mainEntityOfPage: {
                        '@type': 'WebPage',
                        '@id': `https://tapasdevlabs.com/blog/${post.slug}`,
                    },
                }}
            />

            {/* Article reading progress bar */}
            <div
                className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-accent to-cyanGlow z-[60]"
                style={{ width: `${progress * 100}%` }}
            />

            <Header />

            <main>
                <article>
                    <header className="pt-32 pb-12 relative">
                        <div
                            className="absolute inset-0 opacity-20"
                            style={{ background: post.cover }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--bg)]" />
                        <div className="max-w-3xl mx-auto px-4 relative z-10">
                            <Link href="/blog" className="text-xs text-muted hover:text-accent transition-colors">
                                ← All insights
                            </Link>
                            <div className="flex items-center gap-2 mt-5 mb-4 text-xs">
                                <span className="badge">{post.category}</span>
                                <span className="text-muted">
                                    {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                </span>
                                <span className="text-muted">·</span>
                                <span className="text-muted">{post.readingMinutes} min read</span>
                            </div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                className="text-3xl md:text-5xl font-extrabold text-[var(--text)] tracking-tight leading-[1.1]"
                            >
                                {post.title}
                            </motion.h1>
                            <p className="text-base md:text-lg text-muted mt-5 leading-relaxed">{post.excerpt}</p>
                            <div className="mt-6 flex items-center gap-3 text-sm text-muted">
                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent to-cyanGlow flex items-center justify-center text-white font-bold text-xs">
                                    {post.author?.[0] || 'A'}
                                </div>
                                <div>
                                    <div className="text-[var(--text-soft)] font-semibold">{post.author}</div>
                                </div>
                            </div>
                        </div>
                    </header>

                    <div
                        id="article-content"
                        className="prose-cyber max-w-3xl mx-auto px-4 pb-20"
                    >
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
                            <div className="mt-12 pt-8 border-t border-[var(--card-border)] flex flex-wrap gap-2">
                                {post.tags.map((t) => (
                                    <span
                                        key={t}
                                        className="text-[10px] font-mono px-2.5 py-1 rounded glass-card"
                                    >
                                        #{t}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Related posts */}
                    {related && related.length > 0 && (
                        <section className="border-t border-[var(--card-border)] py-16">
                            <div className="max-w-6xl mx-auto px-4">
                                <h3 className="text-2xl font-extrabold text-[var(--text)] mb-8">Keep reading</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                    {related.map((r) => (
                                        <Link
                                            key={r.slug}
                                            href={`/blog/${r.slug}`}
                                            className="group glass-card glow-hover rounded-2xl overflow-hidden block"
                                        >
                                            <div className="aspect-[16/9]" style={{ background: r.cover }} />
                                            <div className="p-5">
                                                <div className="text-[10px] text-accent font-bold uppercase tracking-wider mb-1">{r.category}</div>
                                                <h4 className="text-sm font-bold text-[var(--text)] group-hover:text-accent transition-colors line-clamp-2">
                                                    {r.title}
                                                </h4>
                                            </div>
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
    const related = posts
        .filter((p) => p.slug !== params.slug && p.category === post.category)
        .slice(0, 3)
    return { props: { post, related } }
}
