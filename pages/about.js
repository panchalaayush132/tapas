import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'

import Header from '../components/Header'
import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import StatsCounter from '../components/StatsCounter'
import FounderAvatar from '../components/FounderAvatar'
import SEO from '../components/SEO'
import { team, values, milestones } from '../data/team'

const stats = [
    { value: 5, suffix: '+', label: 'Projects shipped' },
    { value: 2, suffix: '', label: 'Co-founders' },
    { value: 99, suffix: '', label: 'Avg Lighthouse' },
    { value: 100, suffix: '%', label: 'Code ownership' },
]

export default function About() {
    return (
        <div className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="About"
                description="Tapas Devlabs is a two-founder studio building premium web products from Himatnagar, Gujarat. Architecture-first, performance-obsessed, and honest about pricing."
                keywords={['about Tapas Devlabs', 'Tapas founders Aayushya Janmey', 'web design studio Himatnagar', 'software developers Himatnagar']}
                jsonLd={{
                    '@context': 'https://schema.org',
                    '@type': 'Organization',
                    name: 'Tapas Devlabs',
                    url: 'https://tapasdevlabs.com',
                    logo: 'https://tapasdevlabs.com/logo.png',
                    foundingDate: '2026',
                    founders: [
                        { '@type': 'Person', name: 'Aayushya Panchal' },
                        { '@type': 'Person', name: 'Janmey Pandya' },
                    ],
                    address: {
                        '@type': 'PostalAddress',
                        addressLocality: 'Himatnagar',
                        addressRegion: 'Gujarat',
                        addressCountry: 'IN',
                    },
                }}
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="About the studio"
                    title="A two-founder studio for ambitious web products"
                    description="Tapas Devlabs is co-founded by Aayushya Panchal and Janmey Pandya, based in Himatnagar, Gujarat. We staff lean, ship fast, and treat performance and security as defaults — not upsells."
                >
                    <img
                        src="/logo.png"
                        alt="Tapas Devlabs"
                        className="h-14 w-auto rounded-xl object-contain"
                    />
                </PageHero>

                {/* Stats */}
                <section className="section-pad border-y border-[var(--card-border)]">
                    <div className="max-w-6xl mx-auto px-4">
                        <StatsCounter stats={stats} />
                    </div>
                </section>

                {/* Story */}
                <section className="section-pad">
                    <div className="max-w-3xl mx-auto px-4">
                        <SectionHeader eyebrow="Our story" title="How we got here" align="left" />
                        <div className="space-y-5 text-base md:text-lg text-[var(--text-soft)] leading-relaxed">
                            <p>
                                Tapas Devlabs was founded in 2026 by Aayushya Panchal and Janmey Pandya in
                                Himatnagar, Gujarat. Aayushya brings the engineering — years of building
                                production Next.js applications for clients across India and abroad. Janmey
                                brings the design and product strategy — a background in product design and
                                growth marketing.
                            </p>
                            <p>
                                The studio is brand new, but the founders are not. Between them they have
                                shipped 5+ production projects in 2026 alone — headless commerce, OTT
                                streaming, B2B SaaS dashboards, customer portals, and corporate marketing
                                sites. Every project hit Lighthouse 99 in production. Every client became a
                                long-term partner.
                            </p>
                            <p>
                                We started Tapas Devlabs because we wanted to build a studio that worked the
                                way we thought a studio should work: lean, senior, honest about pricing, and
                                obsessed with shipping things that actually move the needle for the client.
                                We are a small team on purpose. We do not plan to grow into an agency. We
                                plan to stay sharp.
                            </p>
                            <p>
                                We work with clients across India, the US, the UK, the EU, the UAE, and
                                Singapore. Our project management is built for async collaboration across time
                                zones. Every project ships with a week-by-week timeline, a shared Slack
                                channel, and 30 days of post-launch support.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Values */}
                <section className="section-pad bg-[var(--bg-2)] border-y border-[var(--card-border)]">
                    <div className="max-w-6xl mx-auto px-4">
                        <SectionHeader eyebrow="Principles" title="What we believe" />
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {values.map((v, i) => (
                                <motion.div
                                    key={v.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: i * 0.05 }}
                                    className="glass-card rounded-2xl p-7"
                                >
                                    <div className="text-3xl mb-4 text-accent">{v.icon}</div>
                                    <h3 className="text-lg font-bold text-[var(--text)] mb-2">{v.title}</h3>
                                    <p className="text-sm text-muted leading-relaxed">{v.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Team — founders */}
                <section className="section-pad">
                    <div className="max-w-5xl mx-auto px-4">
                        <SectionHeader eyebrow="Team" title="The co-founders" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {team.map((m) => (
                                <motion.div
                                    key={m.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4 }}
                                    className="glass-card glow-hover rounded-2xl p-7"
                                >
                                    <div className="flex items-start gap-5">
                                        <FounderAvatar
                                            initials={m.initials}
                                            accent={m.accent}
                                            size={88}
                                            name={m.name}
                                        />
                                        <div className="flex-1">
                                            <h3 className="text-lg font-bold text-[var(--text)]">{m.name}</h3>
                                            <div className="text-xs text-accent font-semibold mb-2">{m.role}</div>
                                            <p className="text-sm text-muted leading-relaxed">{m.bio}</p>
                                            <div className="mt-4 flex items-center gap-3 text-xs">
                                                {m.linkedin && (
                                                    <a
                                                        href={m.linkedin}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-muted hover:text-accent transition-colors font-mono"
                                                    >
                                                        LinkedIn →
                                                    </a>
                                                )}
                                                {m.github && (
                                                    <a
                                                        href={m.github}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-muted hover:text-cyanGlow transition-colors font-mono"
                                                    >
                                                        GitHub →
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Timeline */}
                <section className="section-pad bg-[var(--bg-2)] border-y border-[var(--card-border)]">
                    <div className="max-w-4xl mx-auto px-4">
                        <SectionHeader eyebrow="Milestones" title="The road so far" />
                        <div className="relative pl-8 md:pl-0">
                            <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent via-cyanGlow to-accent/10 md:-translate-x-1/2" />
                            <div className="space-y-10">
                                {milestones.map((m, i) => (
                                    <div
                                        key={`${m.year}-${m.label}`}
                                        className="relative md:grid md:grid-cols-2 md:gap-12 items-center"
                                    >
                                        <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-[var(--bg)] border-2 border-accent md:-translate-x-1/2 z-10">
                                            <span className="absolute inset-1 rounded-full bg-cyanGlow animate-pulse" />
                                        </div>
                                        <div
                                            className={`pl-8 md:pl-0 ${
                                                i % 2 === 0
                                                    ? 'md:text-right md:pr-12'
                                                    : 'md:col-start-2 md:pl-12'
                                            }`}
                                        >
                                            <div className="text-xs font-bold text-accent font-mono mb-1">
                                                {m.year} · {m.label}
                                            </div>
                                            <p className="text-sm md:text-base text-[var(--text-soft)] leading-relaxed">
                                                {m.desc}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="section-pad">
                    <div className="max-w-3xl mx-auto px-4 text-center">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--text)] tracking-tight">
                            Want to work with us?
                        </h2>
                        <p className="text-muted mt-4">
                            We are a small studio and we stay small on purpose. If your project is the right fit,
                            we will give it the attention it deserves.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                            <Link href="/contact" className="btn-premium px-7 py-3.5 rounded-xl text-sm font-bold">
                                Start a project
                            </Link>
                            <Link href="/portfolio" className="btn-outline px-7 py-3.5 rounded-xl text-sm font-semibold">
                                See our work
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
