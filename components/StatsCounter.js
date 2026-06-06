import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

export default function StatsCounter({ stats = [] }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
            {stats.map((s, i) => (
                <StatItem key={i} inView={inView} {...s} />
            ))}
        </div>
    )
}

function StatItem({ value, suffix = '', prefix = '', label, inView }) {
    const [display, setDisplay] = useState(0)
    const numericValue = typeof value === 'number' ? value : parseInt(String(value).replace(/[^0-9]/g, ''), 10) || 0

    useEffect(() => {
        if (!inView) return
        const duration = 1500
        const startTime = performance.now()
        let raf
        const tick = (now) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setDisplay(Math.floor(eased * numericValue))
            if (progress < 1) raf = requestAnimationFrame(tick)
            else setDisplay(numericValue)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [inView, numericValue])

    return (
        <div className="text-center">
            <div className="text-3xl md:text-5xl font-black text-[var(--text)] tracking-tight">
                {prefix}
                {display.toLocaleString()}
                {suffix}
            </div>
            <div className="text-xs md:text-sm text-muted mt-2 uppercase tracking-wider font-semibold">{label}</div>
        </div>
    )
}
