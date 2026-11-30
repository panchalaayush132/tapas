import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const ThemeContext = createContext({
    theme: 'light',
    toggleTheme: () => {},
    setTheme: () => {},
})

export function ThemeProvider({ children }) {
    const [theme, setThemeState] = useState('light')
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        try {
            const saved = window.localStorage.getItem('tdl-theme')
            if (saved === 'light' || saved === 'dark') {
                setThemeState(saved)
                return
            }
        } catch (e) {
            // localStorage unavailable
        }
        const prefersDark =
            window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        setThemeState(prefersDark ? 'dark' : 'light')
    }, [])

    useEffect(() => {
        if (!mounted) return
        const root = document.documentElement
        if (theme === 'dark') {
            root.classList.add('dark')
        } else {
            root.classList.remove('dark')
        }
        try {
            window.localStorage.setItem('tdl-theme', theme)
        } catch (e) {
            // ignore
        }
    }, [theme, mounted])

    const toggleTheme = useCallback(() => {
        setThemeState((t) => (t === 'dark' ? 'light' : 'dark'))
    }, [])

    const setTheme = useCallback((next) => {
        setThemeState(next)
    }, [])

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    return useContext(ThemeContext)
}
