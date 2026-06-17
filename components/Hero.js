import dynamic from 'next/dynamic'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const HeroCanvas = dynamic(() => import('./HeroCanvas'), {
    ssr: false,
    loading: () => (
        <div
            className="absolute inset-0 pointer-events-none z-0"
            style={{ background: 'var(--bg)' }}
        />
    ),
})

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.3,
        },
    },
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94],
        },
    },
}

const buttonVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.6,
            ease: 'easeOut',
        },
    },
}

export default function Hero() {
    const [load3D, setLoad3D] = useState(false)

    useEffect(() => {
        if (typeof window === 'undefined') return
        if ('requestIdleCallback' in window) {
            window.requestIdleCallback(() => setLoad3D(true))
        } else {
            const timer = setTimeout(() => setLoad3D(true), 1000)
            return () => clearTimeout(timer)
        }
    }, [])

    return (
        <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
            {load3D && <HeroCanvas />}

            {/* Premium gradient orbs */}
            <motion.div
                className="absolute top-[15%] left-[5%] w-[35vw] h-[35vw] bg-accent/20 rounded-full filter blur-[100px] pointer-events-none"
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.6, 0.8, 0.6],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />
            <motion.div
                className="absolute bottom-[10%] right-[5%] w-[30vw] h-[30vw] bg-cyanGlow/20 rounded-full filter blur-[100px] pointer-events-none"
                animate={{
                    scale: [1.1, 1, 1.1],
                    opacity: [0.5, 0.7, 0.5],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 2,
                }}
            />

            <motion.div
                className="max-w-4xl mx-auto px-4 w-full relative z-10 text-center flex flex-col items-center"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.div className="flex flex-col items-center" variants={itemVariants}>
                    <motion.div
                        className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[var(--card-border)] border border-accent/30 text-xs font-semibold text-accent mb-6 shadow-inner backdrop-blur-sm"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                    >
                        <motion.span
                            className="w-2 h-2 rounded-full bg-cyanGlow"
                            animate={{ scale: [1, 1.3, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                        <span>Next-Gen Web Architecture</span>
                    </motion.div>

                    <motion.h1 
                        className="hero-title text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight text-[var(--text)] mb-6 max-w-4xl"
                        variants={itemVariants}
                    >
                        World-class websites.
                        <br />
                        <motion.span 
                            className="text-gradient inline-block"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8, duration: 0.8 }}
                        >
                            Built for growth.
                        </motion.span>
                    </motion.h1>

                    <motion.p 
                        className="hero-lead text-base sm:text-lg md:text-xl text-muted max-w-2xl mb-10 leading-relaxed"
                        variants={itemVariants}
                    >
                        Tapas Devlabs is the leading website developer in Himatnagar, Gujarat. We design ultra-premium web experiences optimized for performance, security, and conversion.
                    </motion.p>

                    <motion.div 
                        className="hero-ctas flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
                        variants={containerVariants}
                    >
                        <motion.div variants={buttonVariants}>
                            <Link
                                href="/contact"
                                className="btn-premium px-8 py-4 rounded-xl text-base w-full sm:w-auto text-center font-bold inline-block hover:shadow-lg transition-shadow"
                            >
                                Start your project
                            </Link>
                        </motion.div>
                        <motion.div variants={buttonVariants}>
                            <Link
                                href="/services"
                                className="btn-outline px-8 py-4 rounded-xl text-base w-full sm:w-auto text-center font-semibold inline-block hover:shadow-lg transition-shadow"
                            >
                                Explore services
                            </Link>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    )
}
