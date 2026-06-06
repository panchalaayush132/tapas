import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function MagneticButton({
    children,
    className = '',
    strength = 0.3,
    as = 'button',
    ...props
}) {
    const ref = useRef(null)
    const [offset, setOffset] = useState({ x: 0, y: 0 })

    const onMouseMove = (e) => {
        if (!ref.current) return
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
            animate={{ x: offset.x, y: offset.y }}
            transition={{ type: 'spring', stiffness: 200, damping: 18, mass: 0.4 }}
            className={className}
            {...props}
        >
            {children}
        </Component>
    )
}
