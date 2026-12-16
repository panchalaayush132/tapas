import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { useRouter } from 'next/router'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { ThemeProvider } from '../lib/theme'
import ScrollProgress from './ScrollProgress'
import PageTransition from './PageTransition'
import BackToTop from './BackToTop'
import CommandPalette from './CommandPalette'
import StickyLeadBar from './StickyLeadBar'

export default function Layout({ children }) {
    const router = useRouter()
    const [cmdOpen, setCmdOpen] = useState(false)

    // Smooth Lenis scroll synced to GSAP ScrollTrigger (disabled under reduced motion)
    useEffect(() => {
        if (typeof window === 'undefined') return
        if (
            window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return
        }

        gsap.registerPlugin(ScrollTrigger)

        const lenis = new Lenis({
            duration: 1.1,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            wheelMultiplier: 1,
            // Native touch momentum on mobile — syncTouch causes jitter on phones
            syncTouch: false,
        })
        if (typeof window !== 'undefined') window.__lenis = lenis

        // Buttery anchor scrolling with fixed-header offset (88px)
        const onAnchor = (e) => {
            const a = e.target.closest && e.target.closest('a[href^="#"]')
            if (!a) return
            const id = a.getAttribute('href')
            if (!id || id === '#') return
            const target = document.querySelector(id)
            if (!target) return
            e.preventDefault()
            lenis.scrollTo(target, { offset: -88, duration: 1.4 })
            history.pushState(null, '', id)
        }
        document.addEventListener('click', onAnchor)

        lenis.on('scroll', ScrollTrigger.update)

        const tick = (time) => {
            lenis.raf(time * 1000)
        }
        gsap.ticker.add(tick)
        gsap.ticker.lagSmoothing(0)

        const onRouteDone = () => {
            if (!window.location.hash) {
                lenis.scrollTo(0, { immediate: true })
            }
            ScrollTrigger.refresh()
        }
        router.events.on('routeChangeComplete', onRouteDone)

        return () => {
            document.removeEventListener('click', onAnchor)
            router.events.off('routeChangeComplete', onRouteDone)
            gsap.ticker.remove(tick)
            lenis.destroy()
            if (typeof window !== 'undefined') delete window.__lenis
        }
    }, [router.events])

    // Global Cmd+K / Ctrl+K shortcut & header trigger
    useEffect(() => {
        const onKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault()
                setCmdOpen((prev) => !prev)
            }
        }
        const onCustomOpen = () => setCmdOpen(true)
        window.addEventListener('keydown', onKeyDown)
        window.addEventListener('tdl:open-cmd', onCustomOpen)
        return () => {
            window.removeEventListener('keydown', onKeyDown)
            window.removeEventListener('tdl:open-cmd', onCustomOpen)
        }
    }, [])

    return (
        <ThemeProvider>
            <MotionConfig reducedMotion="user">
                <a
                    href="#main"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[var(--accent)] focus:text-[var(--accent-fg)] focus:text-xs focus:font-mono focus:uppercase focus:tracking-wider"
                >
                    Skip to content
                </a>

                <div className="paper-grain" aria-hidden="true" />
                <ScrollProgress />
                <PageTransition>{children}</PageTransition>
                <BackToTop />
                <StickyLeadBar />
                <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
            </MotionConfig>
        </ThemeProvider>
    )
}
