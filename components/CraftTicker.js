const items = [
    'Next.js Architecture',
    'GSAP Choreography',
    'B2B Product Catalogs',
    'Headless Commerce',
    'Razorpay & Stripe',
    'Core Web Vitals',
    'OTT Streaming',
    '100% Code Ownership',
]

export default function CraftTicker() {
    const repeated = [...items, ...items]

    return (
        <div
            aria-label="Engineering capabilities"
            className="ticker-wrap border-y border-[var(--border)] bg-[var(--bg-2)] py-3.5 overflow-hidden select-none"
        >
            <div className="animate-ticker items-center">
                {repeated.map((label, idx) => (
                    <span key={`${label}-${idx}`} className="inline-flex items-center">
                        <span className="eyebrow px-6 whitespace-nowrap text-[11px]">{label}</span>
                        <span className="text-[var(--border-strong)] font-mono text-xs" aria-hidden="true">
                            /
                        </span>
                    </span>
                ))}
            </div>
        </div>
    )
}
