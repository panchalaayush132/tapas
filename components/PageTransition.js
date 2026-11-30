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
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{
                    duration: 0.22,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="page-content-wrap focus:outline-none"
            >
                {children}
            </motion.div>
        </AnimatePresence>
    )
}
