export default function SectionHeader({
    eyebrow,
    title,
    description,
    className = '',
    align = 'left',
}) {
    const centered = align === 'center'

    if (centered) {
        return (
            <div className={`mb-12 md:mb-16 text-center ${className}`}>
                {eyebrow && <div className="eyebrow mb-4">{eyebrow}</div>}
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.08] text-[var(--text)] max-w-2xl mx-auto text-balance">
                    {title}
                </h2>
                {description && (
                    <p className="text-sm sm:text-base text-muted leading-relaxed max-w-xl mx-auto mt-4 text-balance">
                        {description}
                    </p>
                )}
            </div>
        )
    }

    return (
        <div className={`mb-10 md:mb-14 ${className}`}>
            {eyebrow && <div className="eyebrow mb-3">{eyebrow}</div>}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end">
                <h2 className="lg:col-span-7 font-display text-[1.9rem] sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--text)]">
                    {title}
                </h2>
                {description && (
                    <p className="lg:col-span-5 text-sm sm:text-base text-muted leading-relaxed">
                        {description}
                    </p>
                )}
            </div>
            <div data-rule className="hairline mt-6" />
        </div>
    )
}
