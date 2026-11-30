import { useRef } from 'react'
import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import SEO from '../components/SEO'
import { useEditorialMotion } from '../components/MotionPrimitives'

const sections = [
    {
        title: '1. Information we collect',
        body: [
            'We collect information you provide directly when submitting a project inquiry or contacting us by email. This includes your name, email address, optional phone number, organization name, and project brief.',
        ],
    },
    {
        title: '2. How we use your information',
        body: [
            'We use inquiry details solely to review your project request, respond to you, and prepare a technical scope or proposal. We do not sell, rent, or trade contact details to third parties.',
        ],
    },
    {
        title: '3. Local storage',
        body: [
            'The site stores your selected color theme (light or dark) in browser local storage so the preference persists across visits. We do not run advertising trackers.',
        ],
    },
    {
        title: '4. Data retention & deletion',
        body: [
            'Inquiry records are retained only as long as needed for project communication. To request access, correction, or deletion of your inquiry data, write to tapasdevlabs@gmail.com.',
        ],
    },
    {
        title: '5. Contact',
        body: [
            'Questions about this policy can be directed to tapasdevlabs@gmail.com or +91 79903 86496.',
        ],
    },
]

export default function Privacy() {
    const pageRef = useRef(null)
    useEditorialMotion(pageRef)

    return (
        <div ref={pageRef} className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="Privacy Policy"
                description="Privacy Policy for Tapas Devlabs."
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="Legal"
                    title="Privacy policy"
                    description="Updated 2026. Plain-language summary of what inquiry data we handle."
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
