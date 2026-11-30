export default function FounderAvatar({ initials, size = 64, name }) {
    return (
        <div
            style={{ width: size, height: size }}
            role="img"
            aria-label={name || initials}
            className="shrink-0 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] flex items-center justify-center font-display font-semibold text-lg tracking-tight text-[var(--text)] select-none"
        >
            {initials}
        </div>
    )
}
