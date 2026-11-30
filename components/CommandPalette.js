import { useEffect, useState, useRef, useMemo } from 'react'
import { useRouter } from 'next/router'
import { motion, AnimatePresence } from 'framer-motion'
import {
    MagnifyingGlass,
    ArrowRight,
    ArrowUpRight,
    Copy,
    Check,
    Sun,
    Moon,
} from '@phosphor-icons/react'
import { useTheme } from '../lib/theme'

export default function CommandPalette({ open, onClose }) {
    const router = useRouter()
    const { theme, toggleTheme } = useTheme()
    const [query, setQuery] = useState('')
    const [selectedIdx, setSelectedIdx] = useState(0)
    const [copied, setCopied] = useState(false)
    const inputRef = useRef(null)

    const actions = useMemo(
        () => [
            { id: 'home', group: 'Navigate', label: 'Home', hint: '/', run: () => router.push('/') },
            {
                id: 'work',
                group: 'Navigate',
                label: 'Selected Work',
                hint: '/portfolio',
                run: () => router.push('/portfolio'),
            },
            {
                id: 'amogh',
                group: 'Navigate',
                label: 'Case Study: Amogh Supply',
                hint: '/portfolio/amogh-supply',
                run: () => router.push('/portfolio/amogh-supply'),
            },
            {
                id: 'services',
                group: 'Navigate',
                label: 'Services & Capabilities',
                hint: '/services',
                run: () => router.push('/services'),
            },
            {
                id: 'pricing',
                group: 'Navigate',
                label: 'Pricing & Scope Builder',
                hint: '/pricing',
                run: () => router.push('/pricing'),
            },
            {
                id: 'notes',
                group: 'Navigate',
                label: 'Engineering Notes',
                hint: '/blog',
                run: () => router.push('/blog'),
            },
            {
                id: 'about',
                group: 'Navigate',
                label: 'About Founders',
                hint: '/about',
                run: () => router.push('/about'),
            },
            {
                id: 'contact',
                group: 'Navigate',
                label: 'Start a Project',
                hint: '/contact',
                run: () => router.push('/contact'),
            },
            {
                id: 'theme',
                group: 'Studio',
                label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
                hint: 'Theme',
                icon: theme === 'dark' ? 'sun' : 'moon',
                run: () => toggleTheme(),
            },
            {
                id: 'copy-email',
                group: 'Studio',
                label: copied ? 'Copied tapasdevlabs@gmail.com' : 'Copy Studio Email',
                hint: 'tapasdevlabs@gmail.com',
                icon: 'copy',
                keepOpen: true,
                run: async () => {
                    try {
                        await navigator.clipboard.writeText('tapasdevlabs@gmail.com')
                        setCopied(true)
                        setTimeout(() => setCopied(false), 1800)
                    } catch (e) {
                        // ignore clipboard errors
                    }
                },
            },
            {
                id: 'live-amogh',
                group: 'External',
                label: 'Visit amoghsupply.com',
                hint: 'External',
                external: true,
                run: () => window.open('https://amoghsupply.com', '_blank', 'noopener,noreferrer'),
            },
        ],
        [router, theme, toggleTheme, copied]
    )

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        if (!q) return actions
        return actions.filter(
            (a) =>
                a.label.toLowerCase().includes(q) ||
                a.group.toLowerCase().includes(q) ||
                a.hint.toLowerCase().includes(q)
        )
    }, [actions, query])

    useEffect(() => {
        setSelectedIdx(0)
    }, [query, open])

    useEffect(() => {
        if (!open) {
            setQuery('')
            return
        }
        const t = setTimeout(() => inputRef.current?.focus(), 40)
        return () => clearTimeout(t)
    }, [open])

    useEffect(() => {
        if (!open) return
        const onKeyDown = (e) => {
            if (e.key === 'Escape') {
                e.preventDefault()
                onClose()
            } else if (e.key === 'ArrowDown') {
                e.preventDefault()
                setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0))
            } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setSelectedIdx((i) =>
                    filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
                )
            } else if (e.key === 'Enter' && filtered[selectedIdx]) {
                e.preventDefault()
                const item = filtered[selectedIdx]
                item.run()
                if (!item.keepOpen) onClose()
            }
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [open, filtered, selectedIdx, onClose])

    return (
        <AnimatePresence>
            {open && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Studio command menu"
                    className="fixed inset-0 z-[120] flex items-start justify-center pt-[14vh] px-4"
                >
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.16 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/45 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.98, y: -8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98, y: -8 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-10 w-full max-w-lg rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-2)] shadow-2xl overflow-hidden"
                    >
                        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
                            <MagnifyingGlass
                                size={16}
                                weight="regular"
                                aria-hidden="true"
                                className="text-muted shrink-0"
                            />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Jump to page, theme, or action…"
                                className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-muted focus:outline-none"
                            />
                            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-[var(--border)] text-muted">
                                ESC
                            </kbd>
                        </div>

                        <div className="max-h-[340px] overflow-y-auto p-2">
                            {filtered.length === 0 ? (
                                <div className="py-10 text-center text-xs text-muted font-mono">
                                    No matching commands.
                                </div>
                            ) : (
                                filtered.map((item, idx) => {
                                    const active = idx === selectedIdx
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onMouseEnter={() => setSelectedIdx(idx)}
                                            onClick={() => {
                                                item.run()
                                                if (!item.keepOpen) onClose()
                                            }}
                                            className={`w-full px-3 py-2.5 rounded-lg text-left flex items-center justify-between gap-3 transition-colors ${
                                                active
                                                    ? 'bg-[var(--surface)] text-[var(--text)]'
                                                    : 'text-[var(--text-soft)]'
                                            }`}
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <span className="font-mono text-[10px] uppercase tracking-wider text-muted w-14 shrink-0">
                                                    {item.group}
                                                </span>
                                                <span className="text-sm font-medium truncate">
                                                    {item.label}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2 shrink-0 text-xs font-mono text-muted">
                                                <span className="hidden sm:inline">{item.hint}</span>
                                                {item.icon === 'copy' ? (
                                                    copied ? (
                                                        <Check size={14} weight="bold" aria-hidden="true" />
                                                    ) : (
                                                        <Copy size={14} weight="regular" aria-hidden="true" />
                                                    )
                                                ) : item.icon === 'sun' ? (
                                                    <Sun size={14} weight="regular" aria-hidden="true" />
                                                ) : item.icon === 'moon' ? (
                                                    <Moon size={14} weight="regular" aria-hidden="true" />
                                                ) : item.external ? (
                                                    <ArrowUpRight
                                                        size={14}
                                                        weight="regular"
                                                        aria-hidden="true"
                                                    />
                                                ) : (
                                                    <ArrowRight
                                                        size={14}
                                                        weight="regular"
                                                        aria-hidden="true"
                                                    />
                                                )}
                                            </div>
                                        </button>
                                    )
                                })
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}
