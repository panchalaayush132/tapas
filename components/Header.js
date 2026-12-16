import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { motion, AnimatePresence } from 'framer-motion'
import { List, X, ArrowUpRight, ChatCircle } from '@phosphor-icons/react'
import ThemeToggle from './ThemeToggle'
import { WHATSAPP_LINK } from '../data/gujarat'

const navItems = [
    { href: '/portfolio', label: 'Work' },
    { href: '/services', label: 'Services' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/website-development-gujarat', label: 'Gujarat' },
    { href: '/blog', label: 'Notes' },
    { href: '/about', label: 'About' },
]

export default function Header() {
    const router = useRouter()
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [router.pathname])

    useEffect(() => {
        setOpen(false)
    }, [router.asPath])

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : ''
        return () => {
            document.body.style.overflow = ''
        }
    }, [open])

    const isActive = (href) => {
        if (href === '/') return router.pathname === '/'
        return router.pathname === href || router.pathname.startsWith(href + '/')
    }

    return (
        <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
            <div
                className={`mx-auto transition-all duration-300 ease-out pointer-events-auto ${
                    scrolled && !open
                        ? 'max-w-5xl mt-3 px-4 sm:px-5'
                        : 'max-w-6xl mt-0 px-5 sm:px-6'
                }`}
            >
                <div
                    className={`flex items-center justify-between transition-all duration-300 ease-out ${
                        scrolled && !open
                            ? 'h-14 px-4 sm:px-5 rounded-full bg-[var(--bg)]/90 backdrop-blur-xl border border-[var(--border)] shadow-sm'
                            : open
                              ? 'h-16 px-0 bg-[var(--bg)] border-b border-[var(--border)]'
                              : 'h-16 px-0 bg-transparent border-b border-transparent'
                    }`}
                >
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2.5 text-[var(--text)] hover:opacity-80 transition-opacity"
                    >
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

                    <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
                        {navItems.map((item) => {
                            const active = isActive(item.href)
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`relative px-3.5 py-1.5 text-sm transition-colors rounded-full ${
                                        active
                                            ? 'text-[var(--text)] font-medium'
                                            : 'text-muted hover:text-[var(--text)]'
                                    }`}
                                >
                                    {item.label}
                                    {active && (
                                        <motion.span
                                            layoutId="nav-underline"
                                            className="absolute inset-0 rounded-full bg-[var(--surface)] border border-[var(--border)] -z-10"
                                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                                        />
                                    )}
                                </Link>
                            )
                        })}
                    </nav>

                    <div className="hidden lg:flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => window.dispatchEvent(new Event('tdl:open-cmd'))}
                            aria-label="Open command menu (Ctrl+K)"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-2)] text-[11px] font-mono text-muted hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors"
                        >
                            <span>⌘K</span>
                        </button>
                        <ThemeToggle />
                        <a
                            href={WHATSAPP_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="WhatsApp Tapas Devlabs for website pricing in Gujarat"
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#128c4a] text-white text-xs font-semibold hover:bg-[#0e7a3f] active:scale-[0.97] transition shadow-sm"
                        >
                            <ChatCircle size={15} weight="fill" aria-hidden="true" /> WhatsApp
                        </a>
                        <Link
                            href="/contact"
                            className={`btn-primary px-4 py-2 text-xs font-medium tracking-tight ${
                                scrolled && !open ? 'rounded-full' : 'rounded-full'
                            }`}
                        >
                            <span>Start a project</span>
                            <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                        </Link>
                    </div>

                    <div className="flex lg:hidden items-center gap-2">
                        <ThemeToggle />
                        <button
                            type="button"
                            onClick={() => setOpen((o) => !o)}
                            aria-label={open ? 'Close menu' : 'Open menu'}
                            aria-expanded={open}
                            className="p-2 rounded-md border border-[var(--border)] bg-[var(--bg-2)] text-[var(--text)]"
                        >
                            {open ? (
                                <X size={18} weight="regular" aria-hidden="true" />
                            ) : (
                                <List size={18} weight="regular" aria-hidden="true" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.nav
                        aria-label="Mobile"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="lg:hidden pointer-events-auto border-b border-[var(--border)] bg-[var(--bg)] px-5 pb-6 pt-3"
                    >
                        <div className="flex flex-col divide-y divide-[var(--border)]">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`py-3.5 text-base font-medium transition-colors ${
                                        isActive(item.href) ? 'text-[var(--text)]' : 'text-muted'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                        <div className="mt-5 grid grid-cols-2 gap-2.5">
                            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-whatsapp inline-flex items-center justify-center gap-1.5 py-3 rounded-full text-sm font-medium">
                                <ChatCircle size={16} weight="fill" aria-hidden="true" /> WhatsApp
                            </a>
                            <Link href="/contact" className="btn-primary py-3 rounded-full text-sm">
                                <span>Start a project</span>
                                <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
                            </Link>
                        </div>
                        <p className="mt-4 eyebrow !text-[10px]">Popular · Ahmedabad · Surat · Vadodara · Rajkot · Morbi</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                            {['ahmedabad', 'surat', 'vadodara', 'rajkot', 'morbi'].map((c) => (
                                <Link key={c} href={`/website-development-in-${c}`} className="city-chip !py-1.5 !px-3 !text-xs capitalize">
                                    {c === 'morbi' ? 'Morbi' : c}
                                </Link>
                            ))}
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    )
}
