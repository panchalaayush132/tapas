export default function SectionHeader({
    eyebrow,
    title,
    description,
    className = '',
}) {
    return (
        <div className={`mb-10 md:mb-14 ${className}`}>
            {eyebrow && <div className="eyebrow mb-3">{eyebrow}</div>}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end">
                <h2 className="lg:col-span-7 font-display text-2xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[var(--text)]">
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
