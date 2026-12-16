import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/router'

import Header from '../components/Header'
import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'
import SEO from '../components/SEO'
import { useEditorialMotion } from '../components/MotionPrimitives'
import { SITE_URL, breadcrumbSchema, organizationSchema } from '../lib/seo'

export default function Contact() {
    const router = useRouter()
    const pageRef = useRef(null)
    useEditorialMotion(pageRef)
    const [selectedTier, setSelectedTier] = useState('Select a scope')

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
        <div ref={pageRef} className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
            <SEO
                title="Contact — Website Developer in Himatnagar, Gujarat"
                ogEyebrow="Start a Project"
                description="Contact Tapas Devlabs in Himatnagar, Gujarat. Get website pricing for Ahmedabad, Surat, Vadodara, Rajkot or anywhere in Gujarat — reply within one business day on WhatsApp, call or email."
                keywords={['contact Tapas Devlabs', 'hire web developer Himatnagar', 'website developer contact Gujarat', 'best website developer Gujarat contact']}
                jsonLd={[
                    organizationSchema(),
                    breadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'Contact', path: '/contact' },
                    ]),
                    {
                        '@type': 'ContactPage',
                        name: 'Contact Tapas Devlabs',
                        url: `${SITE_URL}/contact`,
                        mainEntity: { '@id': `${SITE_URL}/#organization` },
                    },
                ]}
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="Contact"
                    title="Tell us what you are building"
                    description="No sales funnels — your inquiry goes directly to the founders and we reply within one business day."
                />

                <section className="pb-24">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div data-reveal className="lg:col-span-8">
                            <ContactForm preSelectedTier={selectedTier} />
                        </div>

                        <aside data-stagger-group className="lg:col-span-4 space-y-4">
                            <div data-stagger-item className="surface-card rounded-xl p-6">
                                <h2 className="eyebrow mb-3">Direct</h2>
                                <a
                                    href="mailto:tapasdevlabs@gmail.com"
                                    className="block text-sm text-[var(--text)] hover:underline underline-offset-4 font-mono mb-2"
                                >
                                    tapasdevlabs@gmail.com
                                </a>
                                <a
                                    href="tel:+917990386496"
                                    className="block text-sm text-[var(--text)] hover:underline underline-offset-4 font-mono"
                                >
                                    +91 79903 86496
                                </a>
                            </div>

                            <div data-stagger-item className="surface-card rounded-xl p-6">
                                <h2 className="eyebrow mb-3">Studio</h2>
                                <p className="text-sm text-[var(--text-soft)] leading-relaxed">
                                    Himatnagar, Gujarat, India
                                    <br />
                                    Remote collaboration across time zones.
                                </p>
                            </div>

                            <div data-stagger-item className="surface-card rounded-xl p-6">
                                <h2 className="eyebrow mb-3">Availability</h2>
                                <div className="flex items-center gap-2 text-sm text-[var(--text-soft)]">
                                    <span
                                        className="inline-block w-1.5 h-1.5 rounded-full bg-signal"
                                        aria-hidden="true"
                                    />
                                    <span>Open for 2026–2027 projects</span>
                                </div>
                            </div>
                        </aside>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
