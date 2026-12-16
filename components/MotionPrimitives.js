import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'

/**
 * Attaches Swiss-editorial GSAP animations scoped to containerRef.
 * Uses SplitText (loaded client-side), ScrollTrigger, and matchMedia for prefers-reduced-motion.
 */
export function useEditorialMotion(containerRef, deps = []) {
    useEffect(() => {
        if (typeof window === 'undefined' || !containerRef?.current) return

        let cancelled = false
        let ctx
        let mm
        let mmH
        const splits = []

        async function initMotion() {
            const mod = await import('gsap/dist/SplitText')
            const SplitText = mod.SplitText || mod.default
            if (cancelled || !containerRef?.current) return

            gsap.registerPlugin(ScrollTrigger, SplitText)

            mm = gsap.matchMedia()
            ctx = gsap.context(() => {
                mm.add('(prefers-reduced-motion: no-preference)', () => {
                    gsap.utils.toArray('[data-split-headline]').forEach((el) => {
                        const split = new SplitText(el, {
                            type: 'lines,words',
                            linesClass: 'overflow-hidden',
                        })
                        splits.push(split)
                        gsap.fromTo(
                            split.words,
                            { yPercent: 110, opacity: 0 },
                            {
                                yPercent: 0,
                                opacity: 1,
                                duration: 0.72,
                                stagger: 0.042,
                                ease: 'expo.out',
                                clearProps: 'transform,opacity',
                            }
                        )
                    })

                    const heroLines = gsap.utils.toArray('[data-hero-line]')
                    if (heroLines.length) {
                        gsap.fromTo(
                            heroLines,
                            { yPercent: 105, opacity: 0 },
                            {
                                yPercent: 0,
                                opacity: 1,
                                duration: 0.76,
                                stagger: 0.08,
                                ease: 'expo.out',
                                clearProps: 'transform,opacity',
                            }
                        )
                    }

                    const heroFade = gsap.utils.toArray('[data-hero-fade]')
                    if (heroFade.length) {
                        gsap.fromTo(
                            heroFade,
                            { y: 14, opacity: 0 },
                            {
                                y: 0,
                                opacity: 1,
                                duration: 0.55,
                                stagger: 0.065,
                                delay: 0.16,
                                ease: 'power2.out',
                                clearProps: 'transform,opacity',
                            }
                        )
                    }

                    gsap.utils.toArray('[data-rule]').forEach((rule) => {
                        gsap.fromTo(
                            rule,
                            { scaleX: 0, transformOrigin: 'left center' },
                            {
                                scaleX: 1,
                                duration: 0.75,
                                ease: 'power2.out',
                                clearProps: 'transform',
                                scrollTrigger: {
                                    trigger: rule,
                                    start: 'top 92%',
                                    once: true,
                                },
                            }
                        )
                    })

                    gsap.utils.toArray('[data-reveal]').forEach((el) => {
                        gsap.fromTo(
                            el,
                            { y: 26, opacity: 0 },
                            {
                                y: 0,
                                opacity: 1,
                                duration: 0.75,
                                ease: 'power3.out',
                                clearProps: 'transform,opacity',
                                scrollTrigger: {
                                    trigger: el,
                                    start: 'top 92%',
                                    once: true,
                                },
                            }
                        )
                        // staggered children inside a reveal block
                        const kids = el.querySelectorAll('[data-reveal-item]')
                        if (kids.length) {
                            gsap.fromTo(kids,
                                { y: 10, opacity: 0 },
                                { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity',
                                  scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
                        }
                    })

                    // Animated counters: <span data-counter="16" data-suffix="+">
                    gsap.utils.toArray('[data-counter]').forEach((el) => {
                        const target = parseFloat(el.dataset.counter || '0')
                        const suffix = el.dataset.suffix || ''
                        const obj = { v: 0 }
                        gsap.to(obj, {
                            v: target, duration: 1.6, ease: 'power2.out',
                            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
                            onUpdate: () => { el.textContent = Math.round(obj.v) + suffix },
                        })
                    })

                    // Generic scroll parallax: data-parallax="0.12"
                    gsap.utils.toArray('[data-parallax]').forEach((el) => {
                        const amt = parseFloat(el.dataset.parallax || '0.1')
                        gsap.fromTo(el, { yPercent: -amt * 100 }, {
                            yPercent: amt * 100, ease: 'none',
                            scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
                        })
                    })

                    gsap.utils.toArray('[data-stagger-group]').forEach((group) => {
                        const items = group.querySelectorAll('[data-stagger-item]')
                        if (!items.length) return
                        gsap.fromTo(
                            items,
                            { y: 18, opacity: 0 },
                            {
                                y: 0,
                                opacity: 1,
                                duration: 0.5,
                                stagger: 0.06,
                                ease: 'power2.out',
                                clearProps: 'transform,opacity',
                                scrollTrigger: {
                                    trigger: group,
                                    start: 'top 86%',
                                    once: true,
                                },
                            }
                        )
                    })

                    // Pinned horizontal rail (desktop): industries scroll sideways
                    mmH = gsap.matchMedia()
                    mmH.add('(min-width: 1024px)', () => {
                        gsap.utils.toArray('[data-hscroll]').forEach((wrap) => {
                            const track = wrap.querySelector('[data-hscroll-track]')
                            if (!track) return
                            const dist = () => Math.max(0, track.scrollWidth - wrap.clientWidth)
                            gsap.to(track, {
                                x: () => -dist(),
                                ease: 'none',
                                scrollTrigger: {
                                    trigger: wrap,
                                    start: 'top top+=90',
                                    end: () => '+=' + dist(),
                                    pin: true,
                                    scrub: 0.6,
                                    anticipatePin: 1,
                                    invalidateOnRefresh: true,
                                    onUpdate: (self) => {
                                        const bar = wrap.querySelector('[data-hprogress]')
                                        if (bar) gsap.set(bar, { scaleX: self.progress })
                                    },
                                },
                            })
                        })
                    })

                    // Scroll-velocity skew (showcase leans with scroll momentum)
                    const skewEls = gsap.utils.toArray('[data-skew]')
                    if (skewEls.length) {
                        const skewTo = gsap.quickTo(skewEls, 'skewY', { duration: 0.35, ease: 'power3' })
                        ScrollTrigger.create({
                            onUpdate: (self) => skewTo(gsap.utils.clamp(-1.5, 1.5, self.getVelocity() / -400)),
                        })
                    }

                    gsap.utils.toArray('[data-parallax-media]').forEach((el) => {
                        gsap.fromTo(
                            el,
                            { yPercent: -4 },
                            {
                                yPercent: 4,
                                ease: 'none',
                                scrollTrigger: {
                                    trigger: el.parentElement || el,
                                    start: 'top bottom',
                                    end: 'bottom top',
                                    scrub: 0.6,
                                },
                            }
                        )
                    })
                })
            }, containerRef)
        }

        initMotion()

        return () => {
            cancelled = true
            splits.forEach((s) => s.revert())
            if (mmH) mmH.revert()
            if (ctx) ctx.revert()
            if (mm) mm.revert()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps)
}
