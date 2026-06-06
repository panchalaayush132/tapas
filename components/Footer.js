import Link from 'next/link'
import { useState } from 'react'

const groups = [
    {
        title: 'Studio',
        links: [
            { href: '/', label: 'Home' },
            { href: '/services', label: 'Services' },
            { href: '/portfolio', label: 'Work' },
            { href: '/pricing', label: 'Pricing' },
            { href: '/about', label: 'About' },
        ],
    },
    {
        title: 'Resources',
        links: [
            { href: '/blog', label: 'Insights' },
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
    const [email, setEmail] = useState('')
    const [state, setState] = useState({ ok: null, loading: false, message: '' })

    async function subscribe(e) {
        e.preventDefault()
        if (!email) return
        setState({ ok: null, loading: true, message: '' })
        // For now: simple success simulation. Wire to /api/subscribe later.
        await new Promise((r) => setTimeout(r, 700))
        setState({ ok: true, loading: false, message: 'Subscribed — welcome aboard.' })
        setEmail('')
    }

    return (
        <footer className="w-full mt-24 relative overflow-hidden border-t border-[var(--card-border)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[30vw] bg-accent/5 rounded-full filter blur-[120px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 py-16 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                    <div className="md:col-span-5">
                        <Link href="/" className="inline-block mb-4">
                            <img
                                src="/logo.png"
                                alt="Tapas Devlabs"
                                className="h-10 w-auto rounded-lg object-contain"
                            />
                        </Link>
                        <p className="text-sm text-muted leading-relaxed mb-6 max-w-sm">
                            Premium web builders and software architects. We design and ship high-performance
                            web apps, e-commerce, and OTT platforms.
                        </p>

                        <form onSubmit={subscribe} className="flex gap-2 max-w-sm">
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@company.com"
                                className="input-cyber flex-1"
                            />
                            <button
                                type="submit"
                                disabled={state.loading}
                                className="btn-premium px-4 py-2.5 rounded-lg text-sm whitespace-nowrap"
                            >
                                {state.loading ? '...' : 'Subscribe'}
                            </button>
                        </form>
                        {state.message && (
                            <div
                                className={`mt-3 text-xs font-semibold ${
                                    state.ok ? 'text-green-500' : 'text-red-500'
                                }`}
                            >
                                {state.message}
                            </div>
                        )}
                    </div>

                    {groups.map((g) => (
                        <div key={g.title} className="md:col-span-2">
                            <h4 className="text-[11px] uppercase tracking-widest font-bold text-[var(--text)] mb-4">
                                {g.title}
                            </h4>
                            <ul className="space-y-2.5">
                                {g.links.map((l) => (
                                    <li key={l.href}>
                                        <Link
                                            href={l.href}
                                            className="text-sm text-muted hover:text-accent transition-colors"
                                        >
                                            {l.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    <div className="md:col-span-3">
                        <h4 className="text-[11px] uppercase tracking-widest font-bold text-[var(--text)] mb-4">
                            Contact
                        </h4>
                        <ul className="space-y-2.5 text-sm text-muted">
                            <li>
                                <a
                                    href="mailto:tapasdevlabs@gmail.com"
                                    className="hover:text-accent transition-colors font-mono"
                                >
                                    tapasdevlabs@gmail.com
                                </a>
                            </li>
                            <li>
                                <a
                                    href="tel:+917990386496"
                                    className="hover:text-cyanGlow transition-colors font-mono"
                                >
                                    +91 79903 86496
                                </a>
                            </li>
                            <li className="leading-relaxed">Himatnagar, Gujarat, India</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-6 border-t border-[var(--card-border)] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted">
                    <div>© {new Date().getFullYear()} Tapas Devlabs. All rights reserved.</div>
                    <div className="flex items-center gap-2">
                        <span className="inline-flex w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        <span>Available for Q4 2025 — 2 slots open</span>
                    </div>
                    <div className="flex items-center gap-3 font-mono">
                        <a
                            href="https://github.com/panchalaayush132/tapas"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="hover:text-accent transition-colors"
                        >
                            GitHub
                        </a>
                        <span className="opacity-30">·</span>
                        <a
                            href="https://www.linkedin.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="hover:text-cyanGlow transition-colors"
                        >
                            LinkedIn
                        </a>
                        <span className="opacity-30">·</span>
                        <a
                            href="https://twitter.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Twitter"
                            className="hover:text-accent transition-colors"
                        >
                            Twitter
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
