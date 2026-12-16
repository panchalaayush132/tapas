import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from '@phosphor-icons/react'

export default function BackToTop() {
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        if (typeof window === 'undefined') return
        const onScroll = () => setVisible(window.scrollY > 560)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <AnimatePresence>
            {visible && (
                <motion.button
                    type="button"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => (window.__lenis ? window.__lenis.scrollTo(0, { duration: 1.4 }) : window.scrollTo({ top: 0, behavior: 'smooth' }))}
                    aria-label="Back to top"
                    className="fixed bottom-24 right-4 md:bottom-24 md:right-6 z-40 w-10 h-10 rounded-full border border-[var(--border-strong)] glass-bar text-[var(--text)] flex items-center justify-center hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] hover:border-[var(--accent)] transition-colors shadow-lg"
                >
                    <ArrowUp size={16} weight="regular" aria-hidden="true" />
                </motion.button>
            )}
        </AnimatePresence>
    )
}
