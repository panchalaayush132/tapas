import { useEffect, useState } from 'react'

export default function ScrollProgress() {
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        if (typeof window === 'undefined') return
        const onScroll = () => {
            const h = document.documentElement
            const total = h.scrollHeight - h.clientHeight
            const pct = total > 0 ? Math.min(Math.max(h.scrollTop / total, 0), 1) : 0
            setProgress(pct)
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        onScroll()
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <div
            className="reading-progress w-full"
            style={{ transform: `scaleX(${progress})` }}
            aria-hidden="true"
        />
    )
}
