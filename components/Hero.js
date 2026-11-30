import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react'
import MagneticButton from './MagneticButton'
import HeroShowcase from './HeroShowcase'

const studioFacts = [
    { label: 'Location', value: 'Himatnagar, Gujarat' },
    { label: 'Core stack', value: 'Next.js · React · GSAP' },
    { label: 'Recent ship', value: 'Amogh Supply (2026)' },
    { label: 'Packages', value: '₹7,999 – ₹1,45,999' },
]

export default function Hero() {
    return (
        <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
            {/* Subtle architectural blueprint coordinate grid */}
            <div
                className="arch-grid absolute inset-0 pointer-events-none opacity-65"
                aria-hidden="true"
            />

            <div className="max-w-6xl mx-auto px-5 sm:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                    <div className="lg:col-span-7">
                        <div data-hero-fade className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-2)] mb-7">
                            <span
                                className="inline-block w-1.5 h-1.5 rounded-full bg-signal animate-pulse"
                                aria-hidden="true"
                            />
                            <span className="eyebrow text-[10px]">
                                Web Engineering Studio · Open for 2026
                            </span>
                        </div>

                        <h1
                            data-split-headline
                            className="font-display text-4xl sm:text-5xl xl:text-[4.1rem] font-semibold tracking-[-0.04em] leading-[1.02] text-[var(--text)]"
                        >
                            Quietly engineered websites built for real businesses.
                        </h1>

                        <p
                            data-hero-fade
                            className="mt-6 text-base sm:text-lg text-[var(--text-soft)] max-w-xl leading-relaxed"
                        >
                            Tapas Devlabs is a two-founder studio in Himatnagar, Gujarat. We craft fast
                            B2B portals, storefronts, and interactive Next.js web apps — with refined
                            motion and zero agency bloat.
                        </p>

                        <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3.5">
                            <MagneticButton as="div" strength={0.18} className="inline-block">
                                <Link
                                    href="/portfolio/amogh-supply"
                                    className="btn-primary px-6 py-3.5 rounded-md text-sm"
                                >
                                    <span>See recent work</span>
                                    <ArrowRight size={16} weight="regular" aria-hidden="true" />
                                </Link>
                            </MagneticButton>

                            <Link
                                href="/contact"
                                className="btn-secondary px-6 py-3.5 rounded-md text-sm"
                            >
                                <span>Start a project</span>
                                <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <HeroShowcase />
                    </div>
                </div>

                <div className="mt-16 md:mt-20">
                    <div data-rule className="hairline mb-6" />
                    <dl
                        data-stagger-group
                        className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
                    >
                        {studioFacts.map((item) => (
                            <div key={item.label} data-stagger-item>
                                <dt className="eyebrow mb-1.5">{item.label}</dt>
                                <dd className="text-sm font-medium text-[var(--text)]">{item.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    )
}
