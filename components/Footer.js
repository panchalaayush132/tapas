import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowUpRight } from '@phosphor-icons/react'

const groups = [
    {
        title: 'Studio',
        links: [
            { href: '/portfolio', label: 'Work' },
            { href: '/services', label: 'Services' },
            { href: '/pricing', label: 'Pricing' },
            { href: '/about', label: 'About' },
        ],
    },
    {
        title: 'Resources',
        links: [
            { href: '/blog', label: 'Notes' },
            { href: '/faq', label: 'FAQ' },
            { href: '/contact', label: 'Contact' },
        ],
    },
    {
        title: 'Legal',
        links: [
            { href: '/privacy', label: 'Privacy' },
            { href: '/terms', label: 'Terms' },
        ],
    },
]

export default function Footer() {
    const [istTime, setIstTime] = useState('')

    useEffect(() => {
        const formatIst = () => {
            try {
                const formatted = new Intl.DateTimeFormat('en-IN', {
                    timeZone: 'Asia/Kolkata',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false,
                }).format(new Date())
                setIstTime(`${formatted} IST`)
            } catch (e) {
                setIstTime('IST')
            }
        }
        formatIst()
        const id = setInterval(formatIst, 30000)
        return () => clearInterval(id)
    }, [])

    return (
        <footer className="w-full border-t border-[var(--border)] bg-[var(--bg)]">
            <div className="max-w-6xl mx-auto px-5 sm:px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                    <div className="md:col-span-5 space-y-5">
                        <Link href="/" className="inline-flex items-center gap-2.5 text-[var(--text)]">
                            <img
                                src="/logo.png"
                                alt="Tapas Devlabs"
                                width={28}
                                height={28}
                                className="h-7 w-7 rounded object-cover"
                            />
                            <span className="font-display font-semibold text-sm tracking-tight">
                                Tapas Devlabs
                            </span>
                        </Link>
                        <p className="text-sm text-muted leading-relaxed max-w-sm">
                            An independent web engineering studio in Himatnagar, Gujarat. We design and
                            build fast corporate portals, B2B catalogs, e-commerce stores, and custom web
                            applications on Next.js.
                        </p>
                        <div className="flex flex-wrap items-center gap-4 pt-1">
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--text)] transition-colors"
                            >
                                <span>Discuss a build</span>
                                <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                            </Link>
                            <span className="hidden sm:inline font-mono text-[11px] text-muted">
                                Press <kbd className="px-1.5 py-0.5 rounded border border-[var(--border)]">⌘K</kbd> to jump
                            </span>
                        </div>
                    </div>

                    {groups.map((g) => (
                        <div key={g.title} className="md:col-span-2">
                            <h3 className="eyebrow mb-4">{g.title}</h3>
                            <ul className="space-y-2.5">
                                {g.links.map((l) => (
                                    <li key={l.href}>
                                        <Link
                                            href={l.href}
                                            className="text-sm text-muted hover:text-[var(--text)] transition-colors"
                                        >
                                            {l.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    <div className="md:col-span-3">
                        <h3 className="eyebrow mb-4">Direct</h3>
                        <ul className="space-y-2.5 text-sm text-muted">
                            <li>
                                <a
                                    href="mailto:tapasdevlabs@gmail.com"
                                    className="hover:text-[var(--text)] transition-colors font-mono text-xs"
                                >
                                    tapasdevlabs@gmail.com
                                </a>
                            </li>
                            <li>
                                <a
                                    href="tel:+917990386496"
                                    className="hover:text-[var(--text)] transition-colors font-mono text-xs"
                                >
                                    +91 79903 86496
                                </a>
                            </li>
                            <li className="text-xs pt-1">
                                Himatnagar, Gujarat{istTime ? ` · ${istTime}` : ''}
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-14 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted">
                    <div>© {new Date().getFullYear()} Tapas Devlabs</div>
                    <div className="flex items-center gap-2 font-mono">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-signal" aria-hidden="true" />
                        <span>Open for select 2026–2027 engagements</span>
                    </div>
                    <div className="flex items-center gap-4 font-mono">
                        <a
                            href="https://github.com/panchalaayush132/tapas"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[var(--text)] transition-colors"
                        >
                            <span>GitHub</span>
                            <ArrowUpRight size={12} weight="regular" aria-hidden="true" />
                        </a>
                        <a
                            href="https://amoghsupply.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[var(--text)] transition-colors"
                        >
                            <span>Amogh Supply</span>
                            <ArrowUpRight size={12} weight="regular" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
