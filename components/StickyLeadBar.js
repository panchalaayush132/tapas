import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { PhoneCall, ChatCircle, ArrowRight } from '@phosphor-icons/react'
import { PHONE_LINK, WHATSAPP_LINK } from '../data/gujarat'

/**
 * Conversion layer for Gujarat leads:
 * - Mobile: sticky bottom bar (Call / WhatsApp / Start Project) after slight scroll
 * - Desktop: floating WhatsApp button bottom-right
 * Hidden on /contact to avoid duplicate conversion paths.
 */
export default function StickyLeadBar() {
    const [show, setShow] = useState(false)
    const [path, setPath] = useState('')

    useEffect(() => {
        setPath(window.location.pathname)
        const onScroll = () => setShow(window.scrollY > 420)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        // router changes don't remount Layout children reliably — re-check on popstate too
        window.addEventListener('popstate', () => setPath(window.location.pathname))
        return () => {
            window.removeEventListener('scroll', onScroll)
        }
    }, [])

    if (path === '/contact') return null

    return (
        <>
            {/* Desktop WhatsApp float */}
            <AnimatePresence>
                {show && (
                    <motion.a
                        initial={{ opacity: 0, scale: 0.6, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.6, y: 16 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Chat on WhatsApp — get website pricing in Gujarat"
                        className="hidden md:inline-flex fixed bottom-6 right-6 z-[70] w-12 h-12 rounded-full bg-[#128c4a] text-white items-center justify-center shadow-lg hover:bg-[#0e7a3f] transition-colors"
                    >
                        <ChatCircle size={26} weight="fill" aria-hidden="true" />
                    </motion.a>
                )}
            </AnimatePresence>

            {/* Mobile sticky lead bar */}
            <AnimatePresence>
                {show && (
                    <motion.div
                        initial={{ y: 90, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 90, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                        className="md:hidden fixed bottom-0 inset-x-0 z-[70] glass-bar border-t border-[var(--border-strong)] px-3 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))]"
                        role="region"
                        aria-label="Quick contact"
                    >
                        <div className="grid grid-cols-3 gap-2">
                            <a
                                href={PHONE_LINK}
                                className="inline-flex items-center justify-center gap-1.5 py-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-2)] text-[13px] font-semibold text-[var(--text)] active:scale-[0.97] transition-transform"
                            >
                                <PhoneCall size={16} weight="bold" aria-hidden="true" /> Call
                            </a>
                            <a
                                href={WHATSAPP_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#128c4a] text-white text-[13px] font-semibold active:scale-[0.97] transition-transform"
                            >
                                <ChatCircle size={16} weight="fill" aria-hidden="true" /> WhatsApp
                            </a>
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[var(--accent)] text-[var(--accent-fg)] text-[13px] font-semibold active:scale-[0.97] transition-transform"
                            >
                                Get Quote <ArrowRight size={15} weight="bold" aria-hidden="true" />
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
