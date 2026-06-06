import { useEffect, useState } from 'react'

export default function CursorFollower() {
    const [pos, setPos] = useState({ x: -100, y: -100 })
    const [ringPos, setRingPos] = useState({ x: -100, y: -100 })
    const [hover, setHover] = useState(false)
    const [enabled, setEnabled] = useState(false)

    useEffect(() => {
        if (typeof window === 'undefined') return
        const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
        setEnabled(isFinePointer)
        if (!isFinePointer) return

        document.documentElement.classList.add('has-custom-cursor')

        let dotX = -100
        let dotY = -100
        let ringX = -100
        let ringY = -100
        let targetX = -100
        let targetY = -100
        let frameId

        const onMove = (e) => {
            targetX = e.clientX
            targetY = e.clientY
        }

        const animate = () => {
            // Dot follows fast
            dotX += (targetX - dotX) * 0.6
            dotY += (targetY - dotY) * 0.6
            // Ring trails slower
            ringX += (targetX - ringX) * 0.18
            ringY += (targetY - ringY) * 0.18
            setPos({ x: dotX, y: dotY })
            setRingPos({ x: ringX, y: ringY })
            frameId = requestAnimationFrame(animate)
        }

        const onOver = (e) => {
            const target = e.target
            if (!target) return
            const interactive = target.closest('a, button, [data-cursor-hover], input, textarea, select, label')
            setHover(!!interactive)
        }

        window.addEventListener('mousemove', onMove)
        window.addEventListener('mouseover', onOver)
        animate()

        return () => {
            window.removeEventListener('mousemove', onMove)
            window.removeEventListener('mouseover', onOver)
            cancelAnimationFrame(frameId)
            document.documentElement.classList.remove('has-custom-cursor')
        }
    }, [])

    if (!enabled) return null

    return (
        <>
            <div
                className="cursor-ring"
                style={{
                    transform: `translate(${ringPos.x - 18}px, ${ringPos.y - 18}px) scale(${hover ? 1.6 : 1})`,
                    borderColor: hover ? '#3de3c9' : 'var(--accent)',
                }}
            />
            <div
                className="cursor-dot"
                style={{
                    transform: `translate(${pos.x - 4}px, ${pos.y - 4}px) scale(${hover ? 0 : 1})`,
                }}
            />
        </>
    )
}
