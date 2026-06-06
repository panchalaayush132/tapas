import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { motion, AnimatePresence } from 'framer-motion'
import ThemeToggle from './ThemeToggle'
import MagneticButton from './MagneticButton'

const navItems = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/portfolio', label: 'Work' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/blog', label: 'Insights' },
    { href: '/about', label: 'About' },
]

export default function Header() {
    const router = useRouter()
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [isHome, setIsHome] = useState(false)

    useEffect(() => {
        setIsHome(router.pathname === '/')
        const onScroll = () => setScrolled(window.scrollY > 20)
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

    const isHeaderActive = scrolled || !isHome || open

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isHeaderActive
                    ? 'py-3 bg-[var(--bg)]/85 backdrop-blur-xl border-b border-[var(--card-border)] shadow-[0_4px_24px_rgba(0,0,0,0.08)]'
                    : 'py-5 bg-transparent'
            }`}
        >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-cyanGlow to-accent opacity-80" />

            <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
                <Link
                    href="/"
                    className="flex items-center space-x-2.5 transition-transform duration-200 hover:scale-[1.03]"
                    data-cursor-hover
                >
                    <img
                        src="/logo.png"
                        alt="Tapas Devlabs"
                        className="h-9 w-auto rounded-lg object-contain"
                    />
                </Link>

                <nav className="hidden lg:flex items-center space-x-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            data-cursor-hover
                            className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                                isActive(item.href)
                                    ? 'text-[var(--text)]'
                                    : 'text-muted hover:text-[var(--text)]'
                            }`}
                        >
                            {item.label}
                            {isActive(item.href) && (
                                <motion.span
                                    layoutId="nav-indicator"
                                    className="absolute inset-0 rounded-lg bg-accent/10 border border-accent/30 -z-10"
                                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                                />
                            )}
                        </Link>
                    ))}
                </nav>

                <div className="hidden lg:flex items-center gap-3">
                    <ThemeToggle />
                    <MagneticButton
                        as="a"
                        href="/contact"
                        strength={0.25}
                        className="btn-premium px-5 py-2.5 rounded-lg text-sm"
                        data-cursor-hover
                    >
                        Start a project
                    </MagneticButton>
                </div>

                <div className="flex lg:hidden items-center gap-2">
                    <ThemeToggle />
                    <button
                        className="p-2 text-[var(--text)] hover:text-accent transition-colors"
                        onClick={() => setOpen((o) => !o)}
                        aria-label="Toggle menu"
                        data-cursor-hover
                    >
                        <div className="w-6 h-5 flex flex-col justify-between relative">
                            <span
                                className={`w-full h-[2px] bg-current transition-all duration-300 ${
                                    open ? 'rotate-45 translate-y-[9px]' : ''
                                }`}
                            />
                            <span
                                className={`w-full h-[2px] bg-current transition-all duration-300 ${
                                    open ? 'opacity-0' : ''
                                }`}
                            />
                            <span
                                className={`w-full h-[2px] bg-current transition-all duration-300 ${
                                    open ? '-rotate-45 -translate-y-[9px]' : ''
                                }`}
                            />
                        </div>
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.nav
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        className="lg:hidden absolute top-[100%] left-4 right-4 mt-2"
                    >
                        <div className="glass-card rounded-2xl p-6 flex flex-col space-y-1 shadow-2xl">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    data-cursor-hover
                                    className={`px-4 py-3 text-base font-semibold rounded-lg transition-colors ${
                                        isActive(item.href)
                                            ? 'text-accent bg-accent/5'
                                            : 'text-muted hover:text-[var(--text)] hover:bg-[var(--card-border)]'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <Link
                                href="/contact"
                                data-cursor-hover
                                className="btn-premium mt-3 py-3 rounded-xl text-center font-bold text-sm"
                            >
                                Start a project
                            </Link>
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    )
}
