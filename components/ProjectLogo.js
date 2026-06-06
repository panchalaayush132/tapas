export default function ProjectLogo({ monogram, accent = '#7c5cff', size = 96 }) {
    const gradientId = `pg-${monogram}-${accent.replace('#', '')}`
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
        >
            <defs>
                <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={accent} stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#3de3c9" stopOpacity="0.9" />
                </linearGradient>
                <linearGradient id={`${gradientId}-2`} x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="white" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>
            </defs>

            {/* Outer rounded square */}
            <rect x="6" y="6" width="88" height="88" rx="22" fill={`url(#${gradientId})`} />
            {/* Top highlight */}
            <rect x="6" y="6" width="88" height="44" rx="22" fill={`url(#${gradientId}-2)`} />
            {/* Subtle inner border */}
            <rect
                x="6.5"
                y="6.5"
                width="87"
                height="87"
                rx="21.5"
                fill="none"
                stroke="white"
                strokeOpacity="0.18"
                strokeWidth="1"
            />
            {/* Monogram text */}
            <text
                x="50"
                y="50"
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily="Inter, system-ui, sans-serif"
                fontSize="38"
                fontWeight="800"
                fill="white"
                letterSpacing="-1"
            >
                {monogram}
            </text>
        </svg>
    )
}
