import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Plus, Minus, X, Check, Play, Pause, Lamp } from '@phosphor-icons/react'
import { WHATSAPP_NUMBER } from '../data/gujarat'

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
        domain: 'tapasdevlabs.com/demo',
        href: '/pricing',
        tag: 'From ₹47,999 · Try the cart',
    },
    {
        id: 'ott',
        label: 'Streaming',
        domain: 'tapasdevlabs.com/demo',
        href: '/pricing',
        tag: 'From ₹1,45,999 · Press play',
    },
]

const mineralGrades = [
    { name: 'Quartz', grade: '99.5% SiO₂', mesh: '100–325 Mesh', port: 'Mundra / Kandla' },
    { name: 'Feldspar', grade: 'Soda & Potash', mesh: 'Ceramic Grade', port: 'Mundra / Kandla' },
    { name: 'Bauxite', grade: 'Refractory Grade', mesh: 'Lumps & Fines', port: 'Mundra / Kandla' },
]

const storeItems = [
    { name: 'Minimalist Ceramic Vessel', price: 2400, grad: 'linear-gradient(135deg,#e8c39e,#b4656f)', kind: 'vessel' },
    { name: 'Architectural Desk Lamp', price: 6800, grad: 'linear-gradient(135deg,#2b2b33,#57534e)', kind: 'lamp' },
]

const streamChapters = [
    { code: '01', title: 'Adaptive HLS Ladder', bitrate: '1080p · 4.8 Mbps', startAt: 18 },
    { code: '02', title: 'Signed Token Gate', bitrate: 'JWT · Edge Auth', startAt: 64 },
]

const DEMO_DURATION_SEC = 760 // 12:40 preview runtime
const fmtTime = (pct) => {
    const s = Math.round((pct / 100) * DEMO_DURATION_SEC)
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export default function HeroShowcase() {
    const [active, setActive] = useState(0)
    const [paused, setPaused] = useState(false)
    const [mineralIdx, setMineralIdx] = useState(0)
    const [cart, setCart] = useState({}) // { productName: qty }
    const [cartOpen, setCartOpen] = useState(false)
    const [chapterIdx, setChapterIdx] = useState(0)
    const [playing, setPlaying] = useState(false)
    const [progress, setProgress] = useState(18)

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

    // OTT preview playback
    useEffect(() => {
        if (!playing) return
        const id = setInterval(() => {
            setProgress((p) => {
                if (p >= 100) { setPlaying(false); return 100 }
                return Math.min(100, p + 0.35)
            })
        }, 150)
        return () => clearInterval(id)
    }, [playing])

    const cartEntries = storeItems.filter((i) => cart[i.name] > 0).map((i) => ({ ...i, qty: cart[i.name] }))
    const cartCount = cartEntries.reduce((n, i) => n + i.qty, 0)
    const cartTotal = cartEntries.reduce((n, i) => n + i.qty * i.price, 0)
    const setQty = (name, qty) =>
        setCart((c) => (qty <= 0 ? { ...c, [name]: 0 } : { ...c, [name]: qty }))
    const orderText = encodeURIComponent(
        `Hello Tapas Devlabs! I tried your store demo and want to order:\n` +
        cartEntries.map((i) => `• ${i.name} × ${i.qty} — ₹${(i.qty * i.price).toLocaleString('en-IN')}`).join('\n') +
        `\nTotal: ₹${cartTotal.toLocaleString('en-IN')}\nPlease share how to get a store like this for my business.`
    )

    const selectChapter = (idx) => {
        setChapterIdx(idx)
        setProgress(streamChapters[idx].startAt)
        setPlaying(true)
    }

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
        <div data-hero-fade data-skew style={{ perspective: '1100px' }}>
            <motion.div
                ref={cardRef}
                onPointerMove={handlePointerMove}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={handlePointerLeave}
                onFocus={() => setPaused(true)}
                onBlur={() => setPaused(false)}
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="surface-card rounded-2xl overflow-hidden shadow-[0_16px_40px_-24px_rgba(23,23,23,0.18)] dark:shadow-[0_16px_40px_-24px_rgba(0,0,0,0.6)]"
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
                <div className="relative p-5 sm:p-6 min-h-[305px] flex flex-col justify-between bg-[var(--bg-2)] overflow-hidden">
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
                                    <button
                                        type="button"
                                        onClick={() => setCartOpen(true)}
                                        className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] hover:opacity-85 transition-opacity"
                                        aria-label={`Open demo bag, ${cartCount} items`}
                                    >
                                        Bag ({cartCount}) →
                                    </button>
                                </div>

                                <div className="space-y-2">
                                    {storeItems.map((item) => (
                                        <div
                                            key={item.name}
                                            className="flex items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5"
                                        >
                                            <span className="w-11 h-11 rounded-lg shrink-0 flex items-center justify-center shadow-inner" style={{ background: item.grad }} aria-hidden="true">
                                                {item.kind === 'lamp'
                                                    ? <Lamp size={20} weight="fill" className="text-white/90" />
                                                    : <span className="block w-4 h-5 rounded-b-full rounded-t-[4px] bg-white/85 shadow" />}
                                            </span>
                                            <div className="flex-1 min-w-0">
                                                <div className="text-xs font-medium text-[var(--text)] truncate">
                                                    {item.name}
                                                </div>
                                                <div className="text-[11px] font-mono text-muted">
                                                    ₹{item.price.toLocaleString('en-IN')}
                                                </div>
                                            </div>
                                            <div className="inline-flex items-center gap-1.5">
                                                {cart[item.name] > 0 && (
                                                    <span className="font-mono text-[11px] text-muted">×{cart[item.name]}</span>
                                                )}
                                                <button
                                                    type="button"
                                                    onClick={() => setQty(item.name, (cart[item.name] || 0) + 1)}
                                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-2)] text-[11px] font-mono text-[var(--text)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] transition-colors"
                                                    aria-label={`Add ${item.name} to bag`}
                                                >
                                                    <Plus size={11} weight="bold" aria-hidden="true" />
                                                    <span>Add</span>
                                                </button>
                                            </div>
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
                                    <div
                                        className={`relative h-[5.5rem] rounded-lg overflow-hidden flex items-center justify-center ${playing ? '' : 'eq-paused'}`}
                                        style={{ background: 'linear-gradient(120deg,#171717 0%,#262626 55%,#1c1917 100%)' }}
                                    >
                                        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-end gap-1.5" aria-hidden="true">
                                            {[16, 28, 20, 34, 24, 30, 18].map((h, i) => (
                                                <span key={i} className="eq-bar w-1.5 rounded-full bg-white/75" style={{ height: h, animationDelay: `${i * 0.13}s`, animationDuration: `${0.8 + (i % 3) * 0.18}s` }} />
                                            ))}
                                        </div>
                                        <span className="absolute top-2.5 left-3 font-mono text-[9px] uppercase tracking-widest text-white/70" aria-hidden="true">Preview · 1080p HLS</span>
                                        <button
                                            type="button"
                                            onClick={() => { if (progress >= 100) setProgress(0); setPlaying((p) => !p) }}
                                            aria-label={playing ? 'Pause preview' : 'Play preview'}
                                            className="relative z-10 w-11 h-11 rounded-full bg-white text-black shadow-lg hover:scale-105 active:scale-95 flex items-center justify-center transition-transform"
                                        >
                                            {playing
                                                ? <Pause size={16} weight="fill" aria-hidden="true" />
                                                : <Play size={16} weight="fill" aria-hidden="true" />}
                                        </button>
                                    </div>
                                    <div className="space-y-1.5">
                                        <div
                                            className="h-3 flex items-center w-full cursor-pointer"
                                            role="slider"
                                            aria-label="Seek preview"
                                            aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}
                                            onClick={(e) => {
                                                const r = e.currentTarget.getBoundingClientRect()
                                                setProgress(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)))
                                            }}
                                        >
                                            <div className="h-1 w-full rounded-full bg-white/15 overflow-hidden pointer-events-none">
                                                <div className="h-full bg-white rounded-full transition-[width] duration-150" style={{ width: `${progress}%` }} />
                                            </div>
                                        </div>
                                        <div className="flex justify-between font-mono text-[10px] text-[#91919c]">
                                            <span>{fmtTime(progress)}</span>
                                            <span>{playing ? '▶ Playing preview' : progress >= 100 ? 'Ended — press play to replay' : 'Tap seek bar or chapters'}</span>
                                            <span>{fmtTime(100)}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                    {streamChapters.map((ch, idx) => (
                                        <button
                                            key={ch.code}
                                            type="button"
                                            onClick={() => selectChapter(idx)}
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

                    {/* Working mini-cart drawer (Commerce demo) */}
                    <AnimatePresence>
                        {cartOpen && (
                            <motion.div
                                initial={{ x: '105%' }}
                                animate={{ x: 0 }}
                                exit={{ x: '105%' }}
                                transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                                className="absolute inset-0 z-20 bg-[var(--bg-2)] flex flex-col p-5 sm:p-6"
                                role="dialog"
                                aria-label="Demo shopping bag"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <span className="font-display text-sm font-semibold text-[var(--text)]">
                                        Your bag {cartCount > 0 && <span className="font-mono text-xs font-normal text-muted">({cartCount})</span>}
                                    </span>
                                    <button type="button" onClick={() => setCartOpen(false)} aria-label="Close bag" className="w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--text)] hover:bg-[var(--surface)] transition-colors">
                                        <X size={14} weight="bold" aria-hidden="true" />
                                    </button>
                                </div>

                                {cartEntries.length === 0 ? (
                                    <div className="flex-1 flex flex-col items-center justify-center text-center gap-2">
                                        <p className="text-sm text-muted">Your bag is empty.</p>
                                        <button type="button" onClick={() => setCartOpen(false)} className="text-xs font-medium text-[var(--text)] underline underline-offset-4">
                                            Add a product to try the demo
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <ul className="space-y-2.5 flex-1 overflow-y-auto">
                                            {cartEntries.map((i) => (
                                                <li key={i.name} className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5">
                                                    <div className="min-w-0">
                                                        <div className="text-xs font-medium text-[var(--text)] truncate">{i.name}</div>
                                                        <div className="text-[11px] font-mono text-muted">₹{i.price.toLocaleString('en-IN')} each</div>
                                                    </div>
                                                    <div className="inline-flex items-center gap-2 shrink-0">
                                                        <button type="button" onClick={() => setQty(i.name, i.qty - 1)} aria-label={`Remove one ${i.name}`} className="w-6 h-6 rounded-md border border-[var(--border-strong)] flex items-center justify-center text-[var(--text)] hover:bg-[var(--surface)]"><Minus size={11} weight="bold" aria-hidden="true" /></button>
                                                        <span className="font-mono text-xs w-4 text-center">{i.qty}</span>
                                                        <button type="button" onClick={() => setQty(i.name, i.qty + 1)} aria-label={`Add one ${i.name}`} className="w-6 h-6 rounded-md border border-[var(--border-strong)] flex items-center justify-center text-[var(--text)] hover:bg-[var(--surface)]"><Plus size={11} weight="bold" aria-hidden="true" /></button>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="pt-4 mt-4 border-t border-[var(--border)] space-y-3">
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-muted">Subtotal</span>
                                                <span className="font-display font-semibold text-[var(--text)]">₹{cartTotal.toLocaleString('en-IN')}</span>
                                            </div>
                                            <a
                                                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${orderText}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn-primary btn-whatsapp w-full py-3 text-sm"
                                            >
                                                Order on WhatsApp — ₹{cartTotal.toLocaleString('en-IN')}
                                            </a>
                                            <p className="text-[11px] text-muted text-center">Demo checkout — in a real store this opens Razorpay.</p>
                                        </div>
                                    </>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="pt-4 mt-4 border-t border-[var(--border)] flex items-center justify-between text-xs">
                        <span className="font-mono text-[11px] text-muted">{current.tag}</span>
                        {current.id === 'commerce' ? (
                            <button type="button" onClick={() => setCartOpen(true)} className="inline-flex items-center gap-1 font-medium text-[var(--text)] hover:underline underline-offset-4">
                                <span>Open cart demo</span>
                                <ArrowUpRight size={13} weight="regular" aria-hidden="true" />
                            </button>
                        ) : current.id === 'ott' ? (
                            <button type="button" onClick={() => { if (progress >= 100) setProgress(0); setPlaying((p) => !p) }} className="inline-flex items-center gap-1 font-medium text-[var(--text)] hover:underline underline-offset-4">
                                <span>{playing ? 'Pause preview' : 'Play preview'}</span>
                                <ArrowUpRight size={13} weight="regular" aria-hidden="true" />
                            </button>
                        ) : (
                            <Link
                                href={current.href}
                                className="inline-flex items-center gap-1 font-medium text-[var(--text)] hover:underline underline-offset-4"
                            >
                                <span>Inspect architecture</span>
                                <ArrowUpRight size={13} weight="regular" aria-hidden="true" />
                            </Link>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
