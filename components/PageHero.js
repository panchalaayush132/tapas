export default function PageHero({ eyebrow, title, description, children }) {
    return (
        <section className="relative pt-32 pb-12 md:pt-44 md:pb-16 overflow-hidden">
            <div className="arch-grid absolute inset-0 pointer-events-none opacity-50" aria-hidden="true" />
            <div className="max-w-6xl mx-auto px-5 sm:px-6 relative">
                <div className="max-w-3xl">
                    {eyebrow && (
                        <div data-hero-fade className="eyebrow mb-4">
                            {eyebrow}
                        </div>
                    )}
                    <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-semibold tracking-[-0.035em] leading-[1.05] text-[var(--text)] overflow-hidden text-balance">
                        <span data-hero-line className="block">
                            {title}
                        </span>
                    </h1>
                    {description && (
                        <p
                            data-hero-fade
                            className="text-[var(--text-soft)] text-base sm:text-lg mt-5 leading-relaxed max-w-2xl"
                        >
                            {description}
                        </p>
                    )}
                    {children && (
                        <div data-hero-fade className="mt-7 flex flex-wrap items-center gap-3">
                            {children}
                        </div>
                    )}
                </div>
                <div data-rule className="hairline mt-12" />
            </div>
        </section>
    )
}
