import { ThemeProvider } from '../lib/theme'
import CursorFollower from './CursorFollower'
import ScrollProgress from './ScrollProgress'
import PageTransition from './PageTransition'
import BackToTop from './BackToTop'

export default function Layout({ children }) {
    return (
        <ThemeProvider>
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-accent focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
            >
                Skip to content
            </a>

            <ScrollProgress />
            <CursorFollower />
            <PageTransition>{children}</PageTransition>
            <BackToTop />
        </ThemeProvider>
    )
}
