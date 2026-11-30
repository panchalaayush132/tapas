import { useRef } from 'react'
import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import SEO from '../components/SEO'
import { useEditorialMotion } from '../components/MotionPrimitives'

const sections = [
    {
        title: '1. Acceptance of terms',
        body: [
            'By accessing tapasdevlabs.com, you agree to these terms of service.',
        ],
    },
    {
        title: '2. Scope & engagement',
        body: [
            'Tapas Devlabs provides web design and software engineering services. Specific deliverables, milestones, and fees are governed by the written statement of work agreed upon for each project.',
        ],
    },
    {
        title: '3. Intellectual property',
        body: [
            'All website materials on tapasdevlabs.com belong to Tapas Devlabs unless otherwise noted. For client builds, repository code and agreed deliverables are assigned to the client upon final milestone payment.',
        ],
    },
    {
        title: '4. Disclaimers',
        body: [
            'This website is provided on an "as is" basis for informational and inquiry purposes.',
        ],
    },
    {
        title: '5. Governing law',
        body: [
            'These terms are governed by the laws of India, with jurisdiction in Gujarat.',
        ],
    },
    {
        title: '6. Contact',
        body: [
            'For questions regarding these terms, email tapasdevlabs@gmail.com.',
        ],
    },
]

export default function Terms() {
    const pageRef = useRef(null)
    useEditorialMotion(pageRef)

    return (
        <div ref={pageRef} className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="Terms of Service"
                description="Terms of Service for Tapas Devlabs."
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="Legal"
                    title="Terms of service"
                    description="Updated 2026. Basic terms governing use of this website."
                />

                <section className="pb-24">
                    <div className="max-w-3xl mx-auto px-5 sm:px-6 space-y-6">
                        {sections.map((s) => (
                            <div key={s.title} className="surface-card rounded-xl p-6 sm:p-7">
                                <h2 className="font-display text-lg font-semibold text-[var(--text)] mb-3">
                                    {s.title}
                                </h2>
                                {s.body.map((p, i) => (
                                    <p
                                        key={i}
                                        className="text-sm sm:text-base text-muted leading-relaxed mb-3 last:mb-0"
                                    >
                                        {p}
                                    </p>
                                ))}
                            </div>
                        ))}

                        <div className="pt-4">
                            <Link href="/contact" className="btn-secondary px-5 py-2.5 rounded-md text-sm">
                                Contact us
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
