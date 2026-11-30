import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Plus, Check, Play } from '@phosphor-icons/react'

const tabs = [
    {
        id: 'b2b',
        label: 'B2B Portal',
        domain: 'amoghsupply.com',
        href: '/portfolio/amogh-supply',
        tag: 'Shipped · 2026',
    },
    {
        id: 'commerce',
        label: 'Storefront',
        domain: 'store-demo.tapasdevlabs.com',
        href: '/pricing',
        tag: 'From ₹47,999',
    },
    {
        id: 'ott',
        label: 'Streaming',
        domain: 'stream-demo.tapasdevlabs.com',
        href: '/pricing',
        tag: 'From ₹1,45,999',
    },
]

const mineralGrades = [
    { name: 'Quartz', grade: '99.5% SiO₂', mesh: '100–325 Mesh', port: 'Mundra / Kandla' },
    { name: 'Feldspar', grade: 'Soda & Potash', mesh: 'Ceramic Grade', port: 'Mundra / Kandla' },
    { name: 'Bauxite', grade: 'Refractory Grade', mesh: 'Lumps & Fines', port: 'Mundra / Kandla' },
]

const storeItems = [
    { name: 'Minimalist Ceramic Vessel', price: 2400 },
    { name: 'Architectural Desk Lamp', price: 6800 },
]

const streamChapters = [
    { code: '01', title: 'Adaptive HLS Ladder', bitrate: '1080p · 4.8 Mbps' },
    { code: '02', title: 'Signed Token Gate', bitrate: 'JWT · Edge Auth' },
]

export default function HeroShowcase() {
    const [active, setActive] = useState(0)
    const [paused, setPaused] = useState(false)
    const [mineralIdx, setMineralIdx] = useState(0)
    const [cartCount, setCartCount] = useState(1)
    const [chapterIdx, setChapterIdx] = useState(0)

    const cardRef = useRef(null)
    const mx = useMotionValue(0)
    const my = useMotionValue(0)
    const springX = useSpring(mx, { stiffness: 180, damping: 24 })
    const springY = useSpring(my, { stiffness: 180, damping: 24 })
    const rotateX = useTransform(springY, [-0.5, 0.5], [3.2, -3.2])
    const rotateY = useTransform(springX, [-0.5, 0.5], [-3.8, 3.8])

    useEffect(() => {
        if (paused) return
        if (
            typeof window !== 'undefined' &&
            window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return
        }
        const id = setInterval(() => {
            setActive((prev) => (prev + 1) % tabs.length)
        }, 5500)
        return () => clearInterval(id)
    }, [paused])

    const handlePointerMove = (e) => {
        if (!cardRef.current) return
        const rect = cardRef.current.getBoundingClientRect()
        mx.set((e.clientX - rect.left) / rect.width - 0.5)
        my.set((e.clientY - rect.top) / rect.height - 0.5)
    }

    const handlePointerLeave = () => {
        setPaused(false)
        mx.set(0)
        my.set(0)
    }

    const current = tabs[active]
    const activeMineral = mineralGrades[mineralIdx]
    const activeChapter = streamChapters[chapterIdx]

    return (
        <div data-hero-fade style={{ perspective: '1100px' }}>
            <motion.div
                ref={cardRef}
                onPointerMove={handlePointerMove}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={handlePointerLeave}
                onFocus={() => setPaused(true)}
                onBlur={() => setPaused(false)}
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="surface-card rounded-2xl overflow-hidden shadow-[0_24px_60px_-24px_rgba(17,17,19,0.22)] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]"
            >
                {/* Browser Chrome */}
                <div className="px-4 py-3 border-b border-[var(--border)] bg-[var(--surface)] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
                    </div>
                    <div className="px-3 py-1 rounded-md bg-[var(--bg-2)] border border-[var(--border)] font-mono text-[11px] text-muted truncate max-w-[210px]">
                        {current.domain}
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-signal animate-pulse" aria-hidden="true" />
                        Live UI
                    </span>
                </div>

                {/* Interactive Mode Selector */}
                <div
                    role="tablist"
                    aria-label="Interactive architecture showcase"
                    className="p-2 border-b border-[var(--border)] grid grid-cols-3 gap-1 bg-[var(--bg)]"
                >
                    {tabs.map((t, i) => {
                        const isSelected = i === active
                        return (
                            <button
                                key={t.id}
                                role="tab"
                                type="button"
                                aria-selected={isSelected}
                                onClick={() => setActive(i)}
                                className={`relative py-2 px-2.5 rounded-lg text-[11px] font-mono transition-colors text-center ${
                                    isSelected
                                        ? 'text-[var(--accent-fg)]'
                                        : 'text-muted hover:text-[var(--text)]'
                                }`}
                            >
                                {isSelected && (
                                    <motion.span
                                        layoutId="hero-tab-pill"
                                        className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                                    />
                                )}
                                <span className="relative z-10">{t.label}</span>
                            </button>
                        )
                    })}
                </div>

                {/* Interactive Mini App Viewport */}
                <div className="p-5 sm:p-6 min-h-[305px] flex flex-col justify-between bg-[var(--bg-2)]">
                    <AnimatePresence mode="wait">
                        {current.id === 'b2b' && (
                            <motion.div
                                key="b2b"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                                className="space-y-4"
                            >
                                <div className="bg-white border border-[var(--border)] rounded-xl p-4 flex items-center justify-between gap-4">
                                    <img
                                        src="/clients/amoghsupply.png"
                                        alt="Amogh Supply"
                                        className="h-11 w-auto object-contain"
                                    />
                                    <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#f1f1ed] text-[#111113]">
                                        Himatnagar · Export
                                    </span>
                                </div>

                                <div>
                                    <div className="eyebrow mb-2">Interactive Spec Preview · Tap Grade</div>
                                    <div className="flex gap-1.5 mb-3">
                                        {mineralGrades.map((m, idx) => (
                                            <button
                                                key={m.name}
                                                type="button"
                                                onClick={() => setMineralIdx(idx)}
                                                className={`px-2.5 py-1 rounded-md text-[11px] font-mono border transition-colors ${
                                                    idx === mineralIdx
                                                        ? 'bg-[var(--accent)] text-[var(--accent-fg)] border-[var(--accent)]'
                                                        : 'bg-[var(--bg)] text-muted border-[var(--border)] hover:text-[var(--text)]'
                                                }`}
                                            >
                                                {m.name}
                                            </button>
                                        ))}
                                    </div>

                                    <motion.div
                                        key={activeMineral.name}
                                        initial={{ opacity: 0.4, y: 4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.18 }}
                                        className="grid grid-cols-3 gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3"
                                    >
                                        <div>
                                            <div className="text-[10px] font-mono text-muted uppercase">Assay</div>
                                            <div className="text-xs font-medium text-[var(--text)] mt-0.5">
                                                {activeMineral.grade}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-mono text-muted uppercase">Sizing</div>
                                            <div className="text-xs font-medium text-[var(--text)] mt-0.5">
                                                {activeMineral.mesh}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-mono text-muted uppercase">Dispatch</div>
                                            <div className="text-xs font-medium text-[var(--text)] mt-0.5">
                                                {activeMineral.port}
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        )}

                        {current.id === 'commerce' && (
                            <motion.div
                                key="commerce"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                                className="space-y-3.5"
                            >
                                <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
                                    <span className="font-display text-xs font-semibold text-[var(--text)]">
                                        Headless Catalog
                                    </span>
                                    <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-[var(--accent)] text-[var(--accent-fg)]">
                                        Bag ({cartCount})
                                    </span>
                                </div>

                                <div className="space-y-2">
                                    {storeItems.map((item) => (
                                        <div
                                            key={item.name}
                                            className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5"
                                        >
                                            <div>
                                                <div className="text-xs font-medium text-[var(--text)]">
                                                    {item.name}
                                                </div>
                                                <div className="text-[11px] font-mono text-muted">
                                                    ₹{item.price.toLocaleString('en-IN')}
                                                </div>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => setCartCount((c) => c + 1)}
                                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-2)] text-[11px] font-mono text-[var(--text)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] transition-colors"
                                            >
                                                <Plus size={11} weight="bold" aria-hidden="true" />
                                                <span>Add</span>
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 flex items-center justify-between text-xs">
                                    <span className="text-muted">Razorpay + Stripe split</span>
                                    <span className="font-mono font-medium text-[var(--text)] inline-flex items-center gap-1">
                                        <Check size={12} weight="bold" aria-hidden="true" />
                                        Instant checkout
                                    </span>
                                </div>
                            </motion.div>
                        )}

                        {current.id === 'ott' && (
                            <motion.div
                                key="ott"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                                className="space-y-3.5"
                            >
                                <div className="rounded-xl bg-[#111113] text-[#f4f4f2] p-4 border border-[#232328] space-y-4">
                                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#91919c]">
                                        <span>{activeChapter.title}</span>
                                        <span>{activeChapter.bitrate}</span>
                                    </div>
                                    <div className="h-14 flex items-center justify-center">
                                        <div className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center">
                                            <Play size={16} weight="fill" aria-hidden="true" />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <div className="h-1 w-full rounded-full bg-white/15 overflow-hidden">
                                            <motion.div
                                                className="h-full bg-white rounded-full"
                                                animate={{ width: chapterIdx === 0 ? '42%' : '76%' }}
                                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                    {streamChapters.map((ch, idx) => (
                                        <button
                                            key={ch.code}
                                            type="button"
                                            onClick={() => setChapterIdx(idx)}
                                            className={`p-2.5 rounded-lg border text-left transition-colors ${
                                                idx === chapterIdx
                                                    ? 'border-[var(--text)] bg-[var(--surface)]'
                                                    : 'border-[var(--border)] bg-[var(--bg)] text-muted'
                                            }`}
                                        >
                                            <div className="text-[10px] font-mono text-muted">
                                                Track {ch.code}
                                            </div>
                                            <div className="text-xs font-medium text-[var(--text)] mt-0.5 truncate">
                                                {ch.title}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="pt-4 mt-4 border-t border-[var(--border)] flex items-center justify-between text-xs">
                        <span className="font-mono text-[11px] text-muted">{current.tag}</span>
                        <Link
                            href={current.href}
                            className="inline-flex items-center gap-1 font-medium text-[var(--text)] hover:underline underline-offset-4"
                        >
                            <span>Inspect architecture</span>
                            <ArrowUpRight size={13} weight="regular" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
