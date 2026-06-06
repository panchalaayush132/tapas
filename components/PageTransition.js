import { AnimatePresence, motion } from 'framer-motion'
import { useRouter } from 'next/router'

export default function PageTransition({ children }) {
    const router = useRouter()

    return (
        <AnimatePresence mode="wait" initial={false}>
            <motion.div
                key={router.asPath}
                id="main"
                tabIndex={-1}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{
                    duration: 0.35,
                    ease: [0.2, 0.8, 0.2, 1],
                }}
                className="page-content-wrap focus:outline-none"
            >
                {children}
            </motion.div>
        </AnimatePresence>
    )
}
