import Link from 'next/link'
import { ArrowRight, ArrowUpRight, ChatCircle, MapPin } from '@phosphor-icons/react'
import MagneticButton from './MagneticButton'
import HeroShowcase from './HeroShowcase'
import { WHATSAPP_LINK, cityPath } from '../data/gujarat'

const stats = [
    { label: 'Gujarat cities served', counter: 16, suffix: '+' },
    { label: 'Websites starting at', prefix: '₹', counter: 7999, suffix: '' , format: true},
    { label: 'Reply within', counter: 24, suffix: ' hrs' },
    { label: 'Post-launch support', counter: 30, suffix: ' days' },
]

export default function Hero() {
    return (
        <section className="relative pt-32 pb-14 md:pt-44 md:pb-20 overflow-hidden">
            {/* Warm aurora + faint architectural grid */}
            <div className="arch-grid absolute inset-0 pointer-events-none opacity-60" aria-hidden="true" />
            <div className="aurora-blob w-[520px] h-[520px] bg-[rgba(232,93,4,0.09)] -top-56 -left-40" style={{ animation: 'aurora-drift 16s ease-in-out infinite' }} aria-hidden="true" />
            <div className="aurora-blob w-[460px] h-[460px] bg-[rgba(13,91,217,0.07)] top-24 -right-32" style={{ animation: 'aurora-drift 20s ease-in-out infinite reverse' }} aria-hidden="true" />
            <div className="aurora-blob w-[300px] h-[300px] bg-[rgba(232,93,4,0.06)] bottom-0 left-1/3" aria-hidden="true" />
            <span data-parallax="0.5" aria-hidden="true" className="watermark text-[24vw] lg:text-[16rem] -bottom-6 right-0 text-right hidden md:block">
                GUJARAT
            </span>

            <div className="max-w-6xl mx-auto px-5 sm:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                    <div className="lg:col-span-7">
                        <div data-hero-fade className="inline-flex flex-wrap items-center gap-2.5 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-2)]/80 backdrop-blur mb-6">
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#25d366] animate-pulse" aria-hidden="true" />
                            <span className="eyebrow text-[10px]">Website Development · Himatnagar, Gujarat · Open for 2026</span>
                        </div>

                        <h1
                            data-split-headline
                            className="font-display text-[2.6rem] sm:text-6xl xl:text-[4.35rem] font-semibold tracking-[-0.04em] leading-[1.0] text-[var(--text)]"
                        >
                            Websites that win Gujarat customers. <span className="text-gradient">Fast, local &amp; honest.</span>
                        </h1>

                        <p data-hero-fade className="mt-6 text-base sm:text-lg text-[var(--text-soft)] max-w-xl leading-relaxed">
                            Tapas Devlabs is a two-founder web studio in <strong className="text-[var(--text)]">Himatnagar, Gujarat</strong> building
                            B2B portals, e-commerce stores and custom Next.js web apps for businesses in Ahmedabad, Surat,
                            Vadodara, Rajkot, Morbi &amp; across India — from <strong className="text-[var(--text)]">₹7,999</strong>, with full code ownership.
                        </p>

                        <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3.5">
                            <MagneticButton as="div" strength={0.18} className="inline-block">
                                <a
                                    href={WHATSAPP_LINK}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-primary btn-whatsapp px-6 py-3.5 text-sm"
                                >
                                    <ChatCircle size={18} weight="fill" aria-hidden="true" />
                                    <span>Get pricing on WhatsApp</span>
                                </a>
                            </MagneticButton>

                            <Link href="/contact" className="btn-primary px-6 py-3.5 text-sm">
                                <span>Start a project</span>
                                <ArrowRight size={16} weight="regular" aria-hidden="true" />
                            </Link>

                            <Link href="/portfolio/amogh-supply" className="btn-secondary px-6 py-3.5 text-sm">
                                <span>See recent work</span>
                                <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
                            </Link>
                        </div>

                        <div data-hero-fade className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
                            {['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Morbi'].map((c) => (
                                <Link key={c} href={cityPath(c.toLowerCase())} className="inline-flex items-center gap-1 hover:text-[var(--text)] transition-colors">
                                    <MapPin size={12} weight="fill" aria-hidden="true" className="text-[var(--saffron)]" />
                                    {c}
                                </Link>
                            ))}
                            <Link href="/website-development-gujarat" className="font-medium text-[var(--text)] underline underline-offset-4 decoration-[var(--border-strong)]">
                                All Gujarat cities →
                            </Link>
                        </div>
                    </div>

                    <div className="lg:col-span-5 relative">
                        <HeroShowcase />
                        <div data-hero-fade className="animate-floaty absolute -left-3 sm:-left-8 -bottom-5 surface-card rounded-2xl px-4 py-3 shadow-[var(--shadow-lift)] flex items-center gap-3 z-10">
                            <span className="w-9 h-9 rounded-full bg-[#25d366]/15 flex items-center justify-center">
                                <ChatCircle size={18} weight="fill" aria-hidden="true" className="text-[#128c4a]" />
                            </span>
                            <span>
                                <span className="block text-xs font-semibold text-[var(--text)]">Reply within 24 hrs</span>
                                <span className="block text-[11px] text-muted">Directly from the founders</span>
                            </span>
                        </div>
                        <div data-hero-fade className="animate-floaty absolute -right-2 sm:-right-5 -top-4 surface-card rounded-2xl px-4 py-2.5 shadow-[var(--shadow-lift)] z-10" style={{ animationDelay: '1.2s' }}>
                            <span className="block font-display text-sm font-semibold text-[var(--text)]">₹7,999 <span className="text-[11px] font-mono font-normal text-muted">onwards</span></span>
                        </div>
                    </div>
                </div>

                <div className="mt-20 md:mt-24">
                    <div data-rule className="hairline mb-8" />
                    <dl data-stagger-group className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((s) => (
                            <div key={s.label} data-stagger-item>
                                <dd className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text)] tabular-nums">
                                    {s.prefix || ''}
                                    <span data-counter={s.counter} data-suffix={s.suffix || ''}>
                                        {s.format ? '7,999' : s.counter}
                                    </span>
                                </dd>
                                <dt className="eyebrow mt-1.5">{s.label}</dt>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    )
}
