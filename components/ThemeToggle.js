import { useTheme } from '../lib/theme'
import { Sun, Moon } from '@phosphor-icons/react'

export default function ThemeToggle({ className = '' }) {
    const { theme, toggleTheme } = useTheme()

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className={`relative p-2 rounded-md border border-[var(--border)] bg-[var(--bg-2)] text-[var(--text)] hover:border-[var(--border-strong)] transition-colors ${className}`}
        >
            <div className="relative w-4 h-4 flex items-center justify-center">
                {theme === 'dark' ? (
                    <Sun size={16} weight="regular" aria-hidden="true" />
                ) : (
                    <Moon size={16} weight="regular" aria-hidden="true" />
                )}
            </div>
        </button>
    )
}
