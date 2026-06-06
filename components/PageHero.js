import { motion } from 'framer-motion'

export default function PageHero({ eyebrow, title, description, children, gradient = true }) {
    return (
        <section className="relative pt-36 pb-16 md:pt-44 md:pb-20 overflow-hidden">
            <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[60vw] h-[40vw] bg-accent/10 rounded-full filter blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-[10%] w-[30vw] h-[30vw] bg-cyanGlow/10 rounded-full filter blur-[100px] pointer-events-none" />

            <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                    className="flex flex-col items-center"
                >
                    {eyebrow && (
                        <span className="chip mb-5">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyanGlow animate-pulse" />
                            {eyebrow}
                        </span>
                    )}
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[var(--text)] tracking-tight leading-[1.05] max-w-4xl">
                        {gradient ? (
                            <>
                                {title.split(' ').slice(0, -1).join(' ')}{' '}
                                <span className="text-gradient">{title.split(' ').slice(-1)}</span>
                            </>
                        ) : (
                            title
                        )}
                    </h1>
                    {description && (
                        <p className="text-muted text-base md:text-lg mt-6 max-w-2xl leading-relaxed">
                            {description}
                        </p>
                    )}
                    {children && <div className="mt-8 flex flex-wrap items-center justify-center gap-4">{children}</div>}
                </motion.div>
            </div>
        </section>
    )
}
