import { useState, useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Plus, ArrowRight } from '@phosphor-icons/react'

import Header from '../components/Header'
import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import SEO from '../components/SEO'
import { useEditorialMotion } from '../components/MotionPrimitives'
import { generalFaqs } from '../data/faqs'
import { breadcrumbSchema, organizationSchema } from '../lib/seo'

const groups = {
    Process: generalFaqs.slice(0, 3),
    Engagement: generalFaqs.slice(3),
}

export default function FAQ() {
    const [open, setOpen] = useState({ 'Process-0': true })
    const pageRef = useRef(null)
    useEditorialMotion(pageRef)

    return (
        <div ref={pageRef} className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="FAQ — Website Cost and Process in Gujarat"
                ogEyebrow="Questions & Process"
                description="Website development FAQs for Gujarat businesses: cost in Gujarat from ₹7,999, timelines, serving Ahmedabad, Surat, Vadodara and Rajkot, code ownership and support — by Tapas Devlabs, Himatnagar."
                jsonLd={[
                    organizationSchema(),
                    breadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'FAQ', path: '/faq' },
                    ]),
                    {
                        '@type': 'FAQPage',
                        mainEntity: generalFaqs.map((f) => ({
                            '@type': 'Question',
                            name: f.q,
                            acceptedAnswer: {
                                '@type': 'Answer',
                                text: f.a,
                            },
                        })),
                    },
                ]}
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="FAQ"
                    title="Common questions"
                    description="Straightforward answers on how projects are scoped, built, and handed over."
                />

                <section className="pb-24">
                    <div className="max-w-3xl mx-auto px-5 sm:px-6 space-y-14">
                        {Object.entries(groups).map(([group, items]) => (
                            <div key={group} data-reveal>
                                <h2 className="eyebrow mb-4">{group}</h2>
                                <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                                    {items.map((f, i) => {
                                        const key = `${group}-${i}`
                                        const isOpen = !!open[key]
                                        return (
                                            <div key={key}>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setOpen((s) => ({ ...s, [key]: !s[key] }))
                                                    }
                                                    aria-expanded={isOpen}
                                                    className="w-full py-5 text-left flex items-center justify-between gap-4"
                                                >
                                                    <h3 className="font-display text-base font-medium text-[var(--text)]">
                                                        {f.q}
                                                    </h3>
                                                    <Plus
                                                        size={16}
                                                        weight="regular"
                                                        aria-hidden="true"
                                                        className={`shrink-0 text-muted transition-transform duration-200 ${
                                                            isOpen ? 'rotate-45 text-[var(--text)]' : ''
                                                        }`}
                                                    />
                                                </button>
                                                <motion.div
                                                    initial={false}
                                                    animate={{
                                                        height: isOpen ? 'auto' : 0,
                                                        opacity: isOpen ? 1 : 0,
                                                    }}
                                                    transition={{ duration: 0.22 }}
                                                    className="overflow-hidden"
                                                >
                                                    <p className="text-sm text-muted leading-relaxed pb-5">
                                                        {f.a}
                                                    </p>
                                                </motion.div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="section-pad bg-[var(--bg-2)] border-t border-[var(--border)]">
                    <div className="max-w-3xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div>
                            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text)]">
                                Still have a question?
                            </h2>
                            <p className="text-sm text-muted mt-1.5">
                                Send us a note and we will reply within one business day.
                            </p>
                        </div>
                        <Link href="/contact" className="btn-primary px-6 py-3 rounded-md text-sm shrink-0">
                            <span>Contact us</span>
                            <ArrowRight size={15} weight="regular" aria-hidden="true" />
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
