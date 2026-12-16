import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, MapPin } from '@phosphor-icons/react'
import SectionHeader from './SectionHeader'
import { gujaratCities, gujaratIndustries, cityPath } from '../data/gujarat'

export function CityCluster() {
    return (
        <section className="section-pad relative overflow-hidden" aria-label="Cities we serve across Gujarat">
            <div className="max-w-6xl mx-auto px-5 sm:px-6 relative">
                <SectionHeader
                    eyebrow="Serving All Gujarat"
                    title="Website development across Gujarat, from Himatnagar"
                    description="In-person meetings in North Gujarat, remote delivery everywhere else. Tap your city for local pricing, timelines and industries we serve there."
                />
                <div data-reveal className="flex flex-wrap gap-2.5">
                    {gujaratCities.map((c) => (
                        <Link key={c.slug} href={cityPath(c.slug)} className="city-chip" data-reveal-item>
                            <MapPin size={14} weight="fill" aria-hidden="true" className="text-[var(--saffron)]" />
                            {c.name}
                            <span className="font-mono text-[10px] text-muted">₹7,999+</span>
                        </Link>
                    ))}
                    <Link
                        href="/website-development-gujarat"
                        className="city-chip !bg-[var(--accent)] !text-[var(--accent-fg)] !border-[var(--accent)]"
                    >
                        View all Gujarat services <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                    </Link>
                </div>
                <p data-reveal className="mt-6 text-xs text-muted max-w-2xl leading-relaxed">
                    Based in <strong className="text-[var(--text)]">Himatnagar, Sabarkantha (383001)</strong> — we serve
                    Ahmedabad, Surat, Vadodara, Rajkot, Gandhinagar, Morbi, Vapi, Ankleshwar, Bharuch, Anand, Mehsana,
                    Bhavnagar, Jamnagar, Palanpur, Nadiad &amp; Surendranagar with the same founder-direct process.
                </p>
            </div>
        </section>
    )
}

export function IndustryGrid() {
    return (
        <section
            className="section-pad bg-[var(--bg-2)] border-y border-[var(--border)] relative overflow-hidden"
            aria-label="Industries we build websites for in Gujarat"
        >
            <div data-hscroll className="max-w-6xl mx-auto px-5 sm:px-6 relative">
                <SectionHeader
                    eyebrow="Gujarat Industries"
                    title="Websites built for how Gujarat actually trades"
                    description="Morbi ships tiles, Surat cuts diamonds, Ankleshwar makes chemicals. Your website should speak your industry's language — specifications, grades and dispatch ports first."
                />
                <p className="eyebrow !text-[10px] mb-4 hidden lg:block" aria-hidden="true">
                    Keep scrolling → industries
                </p>
                <div
                    data-hscroll-track
                    className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row lg:w-max items-stretch gap-5"
                >
                    {gujaratIndustries.map((ind, idx) => (
                        <div key={ind.id} className="w-full lg:w-[350px] lg:shrink-0 flex">
                            <Link
                                href={ind.href}
                                className="surface-card surface-card-interactive group rounded-2xl overflow-hidden flex flex-col h-full w-full hover:-translate-y-1.5 transition-transform duration-300"
                            >
                                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--surface)] border-b border-[var(--border)]">
                                    <Image
                                        src={ind.image}
                                        alt={ind.imageAlt || ind.title}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 350px"
                                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                                    />
                                    <div
                                        className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none"
                                        aria-hidden="true"
                                    />
                                    <span
                                        className="absolute bottom-3 left-4 font-mono text-[11px] font-medium tracking-widest text-white/90 bg-black/45 backdrop-blur-sm px-2 py-0.5 rounded border border-white/15"
                                        aria-hidden="true"
                                    >
                                        {String(idx + 1).padStart(2, '0')}
                                    </span>
                                </div>

                                <div className="p-6 flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--text)] mb-2">
                                            {ind.title}
                                        </h3>
                                        <p className="text-sm text-muted leading-relaxed mb-5">{ind.desc}</p>
                                    </div>
                                    <span className="inline-flex items-center justify-between gap-2 pt-3 border-t border-[var(--border)] text-xs font-medium text-[var(--text)]">
                                        <span className="eyebrow !text-[10px]">{ind.cities}</span>
                                        <ArrowUpRight
                                            size={14}
                                            weight="bold"
                                            aria-hidden="true"
                                            className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[var(--saffron)]"
                                        />
                                    </span>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
                <div
                    className="hidden lg:block h-px bg-[var(--border)] mt-10 relative overflow-hidden"
                    aria-hidden="true"
                >
                    <div
                        data-hprogress
                        className="absolute inset-0 bg-[var(--text)] origin-left"
                        style={{ transform: 'scaleX(0)' }}
                    />
                </div>
            </div>
        </section>
    )
}
