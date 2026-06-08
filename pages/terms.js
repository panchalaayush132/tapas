import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import SEO from '../components/SEO'

const sections = [
    {
        title: '1. Acceptance of terms',
        body: [
            'By accessing or using tapasdevlabs.com, you agree to be bound by these terms of service. If you do not agree, please do not use the site.',
        ],
    },
    {
        title: '2. Services',
        body: [
            'Tapas Devlabs provides web design, web development, e-commerce, and OTT platform services. Specific deliverables, timelines, and fees are agreed upon in a separate written proposal or statement of work before any project begins.',
        ],
    },
    {
        title: '3. Intellectual property',
        body: [
            'All content on this site — text, graphics, logos, code samples — is the property of Tapas Devlabs or its contributors and is protected by applicable copyright laws.',
            'For client projects, intellectual property is assigned to the client on final payment, as detailed in the project statement of work.',
        ],
    },
    {
        title: '4. Use of the site',
        body: [
            'You agree not to misuse the site, attempt to gain unauthorized access, or use the site to engage in unlawful activity. We reserve the right to suspend access for users who violate these terms.',
        ],
    },
    {
        title: '5. Disclaimers',
        body: [
            'The site is provided "as is" without warranties of any kind. We do our best to keep the site available and accurate, but we cannot guarantee uninterrupted access or error-free content.',
        ],
    },
    {
        title: '6. Limitation of liability',
        body: [
            'To the maximum extent permitted by law, Tapas Devlabs will not be liable for any indirect, incidental, or consequential damages arising from your use of this site.',
        ],
    },
    {
        title: '7. Governing law',
        body: [
            'These terms are governed by the laws of India. Any disputes will be resolved in the courts of Ahmedabad, Gujarat.',
        ],
    },
    {
        title: '8. Changes',
        body: [
            'We may update these terms from time to time. The most recent revision date is shown at the top of this page. Continued use of the site after changes constitutes acceptance of the new terms.',
        ],
    },
    {
        title: '9. Contact',
        body: [
            'Questions about these terms? Email us at tapasdevlabs@gmail.com.',
        ],
    },
]

export default function Terms() {
    return (
        <div className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="Terms of Service"
                description="Terms of Service for Tapas Devlabs. Read the terms and conditions for using our website and digital services."
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="Legal"
                    title="Terms of service"
                    description="Last updated: September 2025. The rules of the road for using this site and engaging our studio."
                />

                <section className="pb-20">
                    <div className="max-w-3xl mx-auto px-4 space-y-8">
                        {sections.map((s) => (
                            <div key={s.title} className="glass-card rounded-2xl p-7">
                                <h2 className="text-lg font-bold text-[var(--text)] mb-3">{s.title}</h2>
                                {s.body.map((p, i) => (
                                    <p key={i} className="text-sm md:text-base text-muted leading-relaxed mb-3 last:mb-0">
                                        {p}
                                    </p>
                                ))}
                            </div>
                        ))}

                        <div className="text-center pt-8">
                            <Link href="/contact" className="btn-premium px-7 py-3 rounded-xl text-sm font-bold inline-block">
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
