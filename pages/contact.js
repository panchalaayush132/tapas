import { useEffect, useState } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { motion } from 'framer-motion'

import Header from '../components/Header'
import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'
import SEO from '../components/SEO'

export default function Contact() {
    const router = useRouter()
    const [selectedTier, setSelectedTier] = useState('Service tier (choose)')

    useEffect(() => {
        if (!router.isReady) return
        const tier = router.query.tier
        if (typeof tier !== 'string') return
        const map = {
            informative: 'Informative',
            dynamic: 'Dynamic',
            ecommerce: 'E-commerce',
            ott: 'OTT',
        }
        if (map[tier.toLowerCase()]) {
            setSelectedTier(map[tier.toLowerCase()])
        }
    }, [router.isReady, router.query.tier])

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
            <SEO
                title="Contact"
                description="Get in touch with Tapas Devlabs, the premium web developer in Himatnagar, Gujarat. Tell us about your project and get a custom web blueprint within one business day."
                keywords={['Contact Tapas', 'Hire web developer Himatnagar', 'Hire web developer Bimatnagar', 'Himatnagar website developers contact']}
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="Get in touch"
                    title="Start your digital shift"
                    description="No payment gateways — tell us about your project, and our architects will design a custom solution blueprint. We respond within one business day."
                />

                <section className="pb-24">
                    <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="lg:col-span-2"
                        >
                            <ContactForm preSelectedTier={selectedTier} />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="space-y-4"
                        >
                            <div className="glass-card rounded-2xl p-6">
                                <h3 className="text-xs uppercase tracking-widest font-bold text-accent mb-4">Direct</h3>
                                <a
                                    href="mailto:tapasdevlabs@gmail.com"
                                    className="block text-sm text-[var(--text)] hover:text-accent transition-colors font-mono mb-2"
                                >
                                    tapasdevlabs@gmail.com
                                </a>
                                <a
                                    href="tel:+917990386496"
                                    className="block text-sm text-[var(--text)] hover:text-cyanGlow transition-colors font-mono"
                                >
                                    +91 79903 86496
                                </a>
                            </div>

                            <div className="glass-card rounded-2xl p-6">
                                <h3 className="text-xs uppercase tracking-widest font-bold text-accent mb-4">Studio</h3>
                                <p className="text-sm text-[var(--text-soft)] leading-relaxed">
                                    Himatnagar, Gujarat, India
                                    <br />
                                    Working with clients in IN, US, UK, EU, UAE, and SG.
                                </p>
                            </div>

                            <div className="glass-card rounded-2xl p-6">
                                <h3 className="text-xs uppercase tracking-widest font-bold text-accent mb-4">Response</h3>
                                <div className="flex items-center gap-2 text-sm text-[var(--text-soft)]">
                                    <span className="inline-flex w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                    Typically within 1 business day
                                </div>
                            </div>

                            <div className="glass-card rounded-2xl p-6">
                                <h3 className="text-xs uppercase tracking-widest font-bold text-accent mb-4">Availability</h3>
                                <div className="text-sm text-[var(--text-soft)]">
                                    Q4 2025 — <span className="text-[var(--text)] font-semibold">2 slots open</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
