export default function FounderAvatar({ initials, accent = '#7c5cff', size = 96, name }) {
    const gradientId = `fa-${initials}-${accent.replace('#', '')}`
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label={name || initials}
        >
            <defs>
                <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={accent} stopOpacity="1" />
                    <stop offset="100%" stopColor="#3de3c9" stopOpacity="0.9" />
                </linearGradient>
                <radialGradient id={`${gradientId}-glow`} cx="30%" cy="25%" r="60%">
                    <stop offset="0%" stopColor="white" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                </radialGradient>
            </defs>

            <rect x="0" y="0" width="100" height="100" rx="20" fill={`url(#${gradientId})`} />
            <rect x="0" y="0" width="100" height="100" rx="20" fill={`url(#${gradientId}-glow)`} />
            <rect
                x="0.5"
                y="0.5"
                width="99"
                height="99"
                rx="19.5"
                fill="none"
                stroke="white"
                strokeOpacity="0.2"
                strokeWidth="1"
            />
            <text
                x="50"
                y="50"
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily="Inter, system-ui, sans-serif"
                fontSize="34"
                fontWeight="800"
                fill="white"
                letterSpacing="-0.5"
            >
                {initials}
            </text>
        </svg>
    )
}
