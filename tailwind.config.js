/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                darkBg: '#070709',
                darkCard: '#0f0e15',
                accent: {
                    DEFAULT: '#7c5cff',
                    50: '#f1edff',
                    100: '#e3daff',
                    200: '#c7b4ff',
                    300: '#ab8eff',
                    400: '#8f69ff',
                    500: '#7c5cff',
                    600: '#5a3ed8',
                    700: '#432dab',
                    800: '#2c1c7e',
                    900: '#150b51',
                },
                cyanGlow: {
                    DEFAULT: '#3de3c9',
                    400: '#3de3c9',
                    500: '#22cbb1',
                },
                muted: '#9aa4b2',
                textColor: '#e6eef8',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-8px)' },
                },
                'pulse-glow': {
                    '0%, 100%': { opacity: '0.5', filter: 'blur(40px)' },
                    '50%': { opacity: '0.85', filter: 'blur(60px)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                'gradient-x': {
                    '0%, 100%': { 'background-position': '0% 50%' },
                    '50%': { 'background-position': '100% 50%' },
                },
                'fade-up': {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
            animation: {
                float: 'float 6s ease-in-out infinite',
                glow: 'pulse-glow 8s ease-in-out infinite',
                shimmer: 'shimmer 3s linear infinite',
                'gradient-x': 'gradient-x 8s ease infinite',
                'fade-up': 'fade-up 0.6s ease-out forwards',
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'grid-pattern':
                    "linear-gradient(rgba(124,92,255,0.06) 1px, transparent 1px), linear-gradient(to right, rgba(124,92,255,0.06) 1px, transparent 1px)",
            },
            backgroundSize: {
                'grid-sm': '32px 32px',
                'grid-lg': '64px 64px',
            },
        },
    },
    plugins: [],
}
