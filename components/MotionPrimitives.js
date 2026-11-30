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
                            { y: 18, opacity: 0 },
                            {
                                y: 0,
                                opacity: 1,
                                duration: 0.55,
                                ease: 'power2.out',
                                clearProps: 'transform,opacity',
                                scrollTrigger: {
                                    trigger: el,
                                    start: 'top 88%',
                                    once: true,
                                },
                            }
                        )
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
            if (ctx) ctx.revert()
            if (mm) mm.revert()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps)
}
