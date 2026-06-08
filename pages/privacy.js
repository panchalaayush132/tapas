import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import SEO from '../components/SEO'

const sections = [
    {
        title: '1. Information we collect',
        body: [
            'We collect information you provide directly to us when you fill out a contact form, request a quote, subscribe to our newsletter, or otherwise communicate with us. This may include your name, email address, phone number, company name, and the contents of your message.',
            'We also collect limited technical data automatically when you visit our site, including your IP address, browser type, device type, and pages visited. We use this data to understand how the site is used and to improve it.',
        ],
    },
    {
        title: '2. How we use your information',
        body: [
            'We use the information we collect to respond to your inquiries, deliver the services you have requested, send you updates about our work (only if you opted in), and improve our website and offerings.',
            'We never sell, rent, or trade your personal information to third parties.',
        ],
    },
    {
        title: '3. Cookies',
        body: [
            'Our website uses a small number of cookies and local storage to remember your theme preference (dark or light) and to measure anonymous usage. We do not use advertising cookies.',
        ],
    },
    {
        title: '4. Data storage and security',
        body: [
            'Contact form submissions are stored in a secure database and emailed to our team. We retain lead data for up to 24 months unless you ask us to delete it sooner.',
            'Our production infrastructure runs on Vercel and uses industry-standard encryption in transit and at rest.',
        ],
    },
    {
        title: '5. Your rights',
        body: [
            'You have the right to access, correct, or delete the personal data we hold about you. To exercise any of these rights, email us at tapasdevlabs@gmail.com and we will respond within 30 days.',
        ],
    },
    {
        title: '6. Changes to this policy',
        body: [
            'We may update this privacy policy from time to time. The most recent revision date is shown at the top of this page. Material changes will be communicated by email if you are on our list.',
        ],
    },
    {
        title: '7. Contact',
        body: [
            'Questions about this policy? Email us at tapasdevlabs@gmail.com or call +91 79903 86496.',
        ],
    },
]

export default function Privacy() {
    return (
        <div className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="Privacy Policy"
                description="Privacy Policy for Tapas Devlabs. Learn how we handle your personal data and respect your privacy."
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="Legal"
                    title="Privacy policy"
                    description="Last updated: September 2025. Plain-English summary of what we collect, why, and your rights."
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
