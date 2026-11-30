import { useRef } from 'react'

export default function SpotlightCard({ children, className = '', as: Tag = 'div', ...props }) {
    const ref = useRef(null)

    const onPointerMove = (e) => {
        if (!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`)
        ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`)
    }

    return (
        <Tag
            ref={ref}
            onPointerMove={onPointerMove}
            className={`spotlight-card ${className}`}
            {...props}
        >
            <div className="relative z-10 h-full">{children}</div>
        </Tag>
    )
}
