export default function PageHero({ eyebrow, title, description, children }) {
    return (
        <section className="pt-32 pb-12 md:pt-40 md:pb-16">
            <div className="max-w-6xl mx-auto px-5 sm:px-6">
                <div className="max-w-3xl">
                    {eyebrow && (
                        <div data-hero-fade className="eyebrow mb-4">
                            {eyebrow}
                        </div>
                    )}
                    <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--text)] overflow-hidden">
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
