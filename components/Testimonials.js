import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Testimonials({ items = [] }) {
    const [index, setIndex] = useState(0)
    const [paused, setPaused] = useState(false)

    useEffect(() => {
        if (paused || items.length <= 1) return
        const id = setInterval(() => {
            setIndex((i) => (i + 1) % items.length)
        }, 6000)
        return () => clearInterval(id)
    }, [paused, items.length])

    if (!items.length) return null

    const current = items[index]

    return (
        <div
            className="relative max-w-3xl mx-auto"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden min-h-[260px]">
                <div className="absolute -top-4 -left-4 text-7xl text-accent/15 font-serif leading-none select-none">"</div>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.4 }}
                    >
                        <p className="text-base md:text-lg text-[var(--text-soft)] leading-relaxed italic mb-8">
                            "{current.quote}"
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-cyanGlow flex items-center justify-center text-white font-bold text-lg">
                                {current.name?.[0] || 'C'}
                            </div>
                            <div>
                                <div className="font-bold text-[var(--text)]">{current.name}</div>
                                <div className="text-xs text-muted">
                                    {current.role}
                                    {current.company ? ` · ${current.company}` : ''}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {items.length > 1 && (
                <div className="flex items-center justify-center gap-2 mt-6">
                    {items.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setIndex(i)}
                            aria-label={`Go to testimonial ${i + 1}`}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                                i === index ? 'w-8 bg-accent' : 'w-1.5 bg-[var(--card-border)]'
                            }`}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}
