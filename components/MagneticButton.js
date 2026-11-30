import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function MagneticButton({
    children,
    className = '',
    strength = 0.2,
    as = 'button',
    ...props
}) {
    const ref = useRef(null)
    const [offset, setOffset] = useState({ x: 0, y: 0 })
    const [reduced, setReduced] = useState(false)

    useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
        setReduced(mq.matches)
    }, [])

    const onMouseMove = (e) => {
        if (reduced || !ref.current) return
        const rect = ref.current.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2
        setOffset({ x: x * strength, y: y * strength })
    }
    const onMouseLeave = () => setOffset({ x: 0, y: 0 })

    const Component = motion[as] || motion.button

    return (
        <Component
            ref={ref}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            animate={reduced ? undefined : { x: offset.x, y: offset.y }}
            transition={{ type: 'spring', stiffness: 260, damping: 22, mass: 0.35 }}
            className={className}
            {...props}
        >
            {children}
        </Component>
    )
}
