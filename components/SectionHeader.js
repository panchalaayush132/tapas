export default function SectionHeader({
    eyebrow,
    title,
    description,
    align = 'center',
    className = '',
    gradientLast = false,
}) {
    const alignClass = align === 'left' ? 'items-start text-left' : 'items-center text-center'
    return (
        <div className={`flex flex-col ${alignClass} mb-12 md:mb-16 ${className}`}>
            {eyebrow && (
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-3">
                    {eyebrow}
                </span>
            )}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--text)] tracking-tight max-w-3xl">
                {gradientLast && title.includes(' ') ? (
                    <>
                        {title.split(' ').slice(0, -1).join(' ')}{' '}
                        <span className="text-gradient">{title.split(' ').slice(-1)}</span>
                    </>
                ) : (
                    title
                )}
            </h2>
            {description && (
                <p className="text-muted text-sm md:text-base mt-4 max-w-2xl leading-relaxed">
                    {description}
                </p>
            )}
            <div className="divider-gradient mt-5" />
        </div>
    )
}
