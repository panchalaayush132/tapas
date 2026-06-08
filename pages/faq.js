import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'

import Header from '../components/Header'
import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import SEO from '../components/SEO'
import { generalFaqs } from '../data/faqs'

const groups = {
    Process: generalFaqs.slice(0, 4),
    Working: generalFaqs.slice(4),
}

export default function FAQ() {
    const [open, setOpen] = useState({})

    return (
        <div className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="FAQ"
                description="Common questions about working with Tapas Devlabs: process, pricing, code ownership, and what happens after launch."
                keywords={['web design FAQ', 'website design process Himatnagar', 'hire web developer questions']}
                jsonLd={{
                    '@context': 'https://schema.org',
                    '@type': 'FAQPage',
                    mainEntity: generalFaqs.map((f) => ({
                        '@type': 'Question',
                        name: f.q,
                        acceptedAnswer: {
                            '@type': 'Answer',
                            text: f.a,
                        },
                    })),
                }}
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="FAQ"
                    title="Common questions, honest answers"
                    description="If you have a question that is not answered here, get in touch. We respond within one business day."
                />

                <section className="pb-20">
                    <div className="max-w-3xl mx-auto px-4 space-y-12">
                        {Object.entries(groups).map(([group, items]) => (
                            <div key={group}>
                                <h2 className="text-xs uppercase tracking-widest font-bold text-accent mb-5">{group}</h2>
                                <div className="space-y-3">
                                    {items.map((f, i) => {
                                        const key = `${group}-${i}`
                                        const isOpen = !!open[key]
                                        return (
                                            <motion.div
                                                key={key}
                                                initial={{ opacity: 0, y: 10 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.3, delay: i * 0.03 }}
                                            >
                                                <button
                                                    onClick={() => setOpen((s) => ({ ...s, [key]: !s[key] }))}
                                                    className="w-full glass-card rounded-xl p-5 text-left"
                                                >
                                                    <div className="flex items-center justify-between gap-4">
                                                        <h3 className="font-bold text-[var(--text)]">{f.q}</h3>
                                                        <span
                                                            className={`text-accent text-xl transition-transform ${
                                                                isOpen ? 'rotate-45' : ''
                                                            }`}
                                                        >
                                                            +
                                                        </span>
                                                    </div>
                                                    <motion.div
                                                        initial={false}
                                                        animate={{
                                                            height: isOpen ? 'auto' : 0,
                                                            opacity: isOpen ? 1 : 0,
                                                        }}
                                                        transition={{ duration: 0.3 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <p className="text-sm text-muted leading-relaxed mt-3">{f.a}</p>
                                                    </motion.div>
                                                </button>
                                            </motion.div>
                                        )
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="section-pad bg-[var(--bg-2)] border-t border-[var(--card-border)]">
                    <div className="max-w-3xl mx-auto px-4 text-center">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--text)] tracking-tight">
                            Still have questions?
                        </h2>
                        <p className="text-muted mt-4">
                            The fastest way to get an answer is to send us a message. We respond within one business day.
                        </p>
                        <Link
                            href="/contact"
                            className="mt-8 inline-block btn-premium px-7 py-3.5 rounded-xl text-sm font-bold"
                        >
                            Contact us
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
