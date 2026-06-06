import { useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'

import Header from '../components/Header'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import SectionHeader from '../components/SectionHeader'
import StatsCounter from '../components/StatsCounter'
import Testimonials from '../components/Testimonials'
import ProjectLogo from '../components/ProjectLogo'
import { projects } from '../data/portfolio'
import { testimonials } from '../data/testimonials'

const featuredProjects = projects.slice(0, 4)

const stats = [
    { value: 5, suffix: '+', label: 'Projects shipped' },
    { value: 5, suffix: '+', label: 'Happy clients' },
    { value: 99, suffix: '', label: 'Lighthouse avg' },
    { value: 2, suffix: '', label: 'Co-founders' },
]

const servicesTeaser = [
    {
        id: 'web-apps',
        title: 'Custom Web Apps',
        desc: 'High-performance Next.js applications with pixel-perfect UI and rock-solid architecture.',
        href: '/services#web-apps',
    },
    {
        id: 'ecommerce',
        title: 'E-commerce Platforms',
        desc: 'Headless storefronts engineered for conversion, speed, and global scale.',
        href: '/services#ecommerce',
    },
    {
        id: 'ott',
        title: 'OTT & Streaming',
        desc: 'Subscription video platforms with adaptive playback and gated content delivery.',
        href: '/services#ott',
    },
]

export default function Home() {
    useEffect(() => {
        if (typeof window === 'undefined') return
        gsap.registerPlugin(ScrollTrigger)
        const sections = document.querySelectorAll('.animate-section')
        const isMobile = window.innerWidth < 768
        sections.forEach((section) => {
            gsap.fromTo(
                section,
                { opacity: 0, y: isMobile ? 18 : 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: isMobile ? 0.5 : 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: section,
                        start: isMobile ? 'top 92%' : 'top 85%',
                        toggleActions: 'play none none none',
                    },
                }
            )
        })
        return () => {
            ScrollTrigger.getAll().forEach((t) => t.kill())
        }
    }, [])

    return (
        <div className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <Head>
                <title>Tapas Devlabs — Premium Web Builders & Software Architects</title>
                <meta
                    name="description"
                    content="Tapas Devlabs designs and ships ultra-premium web applications, e-commerce, and OTT platforms on Next.js. Performance, security, and conversion — built in."
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'ProfessionalService',
                            name: 'Tapas Devlabs',
                            url: 'https://tapasdevlabs.com',
                            telephone: '+917990386496',
                            email: 'tapasdevlabs@gmail.com',
                            foundingDate: '2026',
                            priceRange: '₹19999 - ₹199999',
                            address: {
                                '@type': 'PostalAddress',
                                addressLocality: 'Himatnagar',
                                addressRegion: 'Gujarat',
                                addressCountry: 'IN',
                            },
                            founder: [
                                { '@type': 'Person', name: 'Aayushya Panchal' },
                                { '@type': 'Person', name: 'Janmey Pandya' },
                            ],
                        }),
                    }}
                />
            </Head>

            <Header />

            <main>
                <Hero />

                {/* Stats Strip */}
                <section className="relative section-pad border-y border-[var(--card-border)]">
                    <div className="max-w-6xl mx-auto px-4">
                        <StatsCounter stats={stats} />
                    </div>
                </section>

                {/* Services teaser */}
                <div className="animate-section">
                    <section className="section-pad relative overflow-hidden">
                        <div className="max-w-6xl mx-auto px-4 relative z-10">
                            <SectionHeader
                                eyebrow="What we build"
                                title="Three things, done exceptionally well"
                                description="We do not try to be everything to everyone. We focus on the three categories where we can ship best-in-class work, every single time."
                            />
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {servicesTeaser.map((s, i) => (
                                    <Link
                                        key={s.id}
                                        href={s.href}
                                        className="glass-card glow-hover rounded-2xl p-8 block"
                                    >
                                        <div className="text-3xl mb-4">
                                            {i === 0 ? '◆' : i === 1 ? '◈' : '◇'}
                                        </div>
                                        <h3 className="text-xl font-bold text-[var(--text)] mb-2">{s.title}</h3>
                                        <p className="text-sm text-muted leading-relaxed mb-4">{s.desc}</p>
                                        <span className="text-xs font-bold text-accent inline-flex items-center gap-1">
                                            Learn more
                                            <span>→</span>
                                        </span>
                                    </Link>
                                ))}
                            </div>
                            <div className="mt-10 text-center">
                                <Link href="/services" className="btn-outline px-6 py-3 rounded-xl text-sm font-semibold inline-block">
                                    View all services
                                </Link>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Featured Projects */}
                <div className="animate-section">
                    <section className="section-pad relative overflow-hidden bg-[var(--bg-2)]">
                        <div className="max-w-6xl mx-auto px-4 relative z-10">
                            <SectionHeader
                                eyebrow="Selected work"
                                title="Featured projects"
                                description="A small sample of what we have shipped recently. Full case studies live on the work page."
                            />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {featuredProjects.map((p) => (
                                    <Link
                                        key={p.slug}
                                        href={`/portfolio/${p.slug}`}
                                        className="group glass-card glow-hover rounded-2xl overflow-hidden block"
                                    >
                                        <div
                                            className="aspect-[16/10] relative overflow-hidden"
                                            style={{ background: p.cover }}
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                            <div className="absolute top-4 left-4">
                                                <ProjectLogo
                                                    monogram={p.monogram}
                                                    accent={p.accent}
                                                    size={60}
                                                />
                                            </div>
                                            <div className="absolute top-4 right-4">
                                                <span className="badge bg-white/90 text-black border-0">
                                                    {p.category}
                                                </span>
                                            </div>
                                            <div className="absolute bottom-4 right-4 text-white/90 text-xs font-mono">
                                                {p.year}
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <h3 className="text-lg font-bold text-[var(--text)] mb-1 group-hover:text-accent transition-colors">
                                                {p.title}
                                            </h3>
                                            <p className="text-sm text-muted leading-relaxed line-clamp-2">
                                                {p.summary}
                                            </p>
                                            <div className="mt-4 flex flex-wrap gap-1.5">
                                                {p.tags.slice(0, 3).map((t) => (
                                                    <span
                                                        key={t}
                                                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--card-border)] text-muted"
                                                    >
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                            <div className="mt-10 text-center">
                                <Link
                                    href="/portfolio"
                                    className="btn-premium px-6 py-3 rounded-xl text-sm font-bold inline-block"
                                >
                                    See all work
                                </Link>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Testimonials */}
                <div className="animate-section">
                    <section className="section-pad relative overflow-hidden">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[40vw] bg-accent/5 rounded-full filter blur-[120px] pointer-events-none" />
                        <div className="max-w-6xl mx-auto px-4 relative z-10">
                            <SectionHeader
                                eyebrow="Clients"
                                title="What people say about working with us"
                            />
                            <Testimonials items={testimonials} />
                        </div>
                    </section>
                </div>

                {/* CTA */}
                <div className="animate-section">
                    <section className="section-pad relative overflow-hidden">
                        <div className="max-w-5xl mx-auto px-4 relative z-10">
                            <div className="relative overflow-hidden glass-card rounded-3xl p-10 md:p-16 text-center">
                                <div className="absolute -top-20 -right-20 w-72 h-72 bg-accent/20 rounded-full filter blur-[80px]" />
                                <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-cyanGlow/20 rounded-full filter blur-[80px]" />
                                <div className="relative z-10">
                                    <span className="chip mb-4">Available · Q4 2025</span>
                                    <h2 className="text-3xl md:text-5xl font-extrabold text-[var(--text)] tracking-tight max-w-2xl mx-auto leading-tight">
                                        Ready to build something{' '}
                                        <span className="text-gradient">exceptional</span>?
                                    </h2>
                                    <p className="text-muted text-sm md:text-base mt-5 max-w-xl mx-auto">
                                        No payment gateways — just tell us about your project. We respond within
                                        one business day with a custom solution blueprint.
                                    </p>
                                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                                        <Link href="/contact" className="btn-premium px-7 py-3.5 rounded-xl text-sm font-bold w-full sm:w-auto">
                                            Start your project
                                        </Link>
                                        <Link href="/pricing" className="btn-outline px-7 py-3.5 rounded-xl text-sm font-semibold w-full sm:w-auto">
                                            See pricing
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    )
}
