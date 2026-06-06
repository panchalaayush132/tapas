import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'

export default function ContactForm({ preSelectedTier }) {
    const router = useRouter()
    const [state, setState] = useState({ loading: false, ok: null, message: '' })
    const [selectedTier, setSelectedTier] = useState(preSelectedTier || 'Service tier (choose)')

    useEffect(() => {
        if (preSelectedTier) {
            setSelectedTier(preSelectedTier)
            return
        }
        if (!router.isReady) return
        const hash = window.location.hash
        if (hash.startsWith('#contact-')) {
            const tierName = hash.replace('#contact-', '')
            if (tierName === 'informative') setSelectedTier('Informative')
            else if (tierName === 'dynamic') setSelectedTier('Dynamic')
            else if (tierName === 'ecommerce') setSelectedTier('E-commerce')
            else if (tierName === 'ott') setSelectedTier('OTT')
        }
        const tier = router.query.tier
        if (typeof tier === 'string') {
            const map = {
                informative: 'Informative',
                dynamic: 'Dynamic',
                ecommerce: 'E-commerce',
                ott: 'OTT',
            }
            if (map[tier.toLowerCase()]) setSelectedTier(map[tier.toLowerCase()])
        }
    }, [router.isReady, router.query.tier, preSelectedTier])

    async function submit(e) {
        e.preventDefault()
        const fd = new FormData(e.target)
        const body = Object.fromEntries(fd.entries())
        setState((s) => ({ ...s, loading: true, ok: null }))
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            })
            const data = await res.json()
            if (res.ok) {
                setState({ loading: false, ok: true, message: 'Thanks — we received your message.' })
                e.target.reset()
                setSelectedTier('Service tier (choose)')
            } else {
                setState({ loading: false, ok: false, message: data?.error || 'Submission failed' })
            }
        } catch (err) {
            setState({ loading: false, ok: false, message: err.message })
        }
    }

    return (
        <form
            onSubmit={submit}
            className="contact-form w-full glass-card rounded-2xl p-6 md:p-10 border border-[var(--card-border)]"
            id="contact"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-[11px] font-bold text-muted uppercase tracking-wider mb-2">
                        Full Name
                    </label>
                    <input name="name" placeholder="e.g. Jane Doe" required className="input-cyber" />
                </div>
                <div>
                    <label className="block text-[11px] font-bold text-muted uppercase tracking-wider mb-2">
                        Company Name (Optional)
                    </label>
                    <input name="company" placeholder="e.g. Acme Corp" className="input-cyber" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-[11px] font-bold text-muted uppercase tracking-wider mb-2">
                        Email Address
                    </label>
                    <input
                        name="email"
                        type="email"
                        placeholder="e.g. jane@company.com"
                        required
                        className="input-cyber"
                    />
                </div>
                <div>
                    <label className="block text-[11px] font-bold text-muted uppercase tracking-wider mb-2">
                        Phone Number
                    </label>
                    <input name="phone" placeholder="e.g. +91 98765 43210" className="input-cyber" />
                </div>
            </div>

            <div className="mb-6">
                <label className="block text-[11px] font-bold text-muted uppercase tracking-wider mb-2">
                    Service Tier Interest
                </label>
                <select
                    name="tier"
                    value={selectedTier}
                    onChange={(e) => setSelectedTier(e.target.value)}
                    className="input-cyber appearance-none cursor-pointer"
                    style={{
                        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239aa4b2' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 16px center',
                        backgroundSize: '16px',
                    }}
                >
                    <option>Service tier (choose)</option>
                    <option>Informative</option>
                    <option>Dynamic</option>
                    <option>E-commerce</option>
                    <option>OTT</option>
                    <option>Custom / Not Sure</option>
                </select>
            </div>

            <div className="mb-6">
                <label className="block text-[11px] font-bold text-muted uppercase tracking-wider mb-2">
                    Project Brief
                </label>
                <textarea
                    name="message"
                    rows="5"
                    placeholder="Describe your goals, tech stack preference, and target timeline..."
                    className="input-cyber resize-none"
                ></textarea>
            </div>

            <div className="form-actions mt-8 flex flex-col items-center">
                <button
                    className="btn-premium px-8 py-4 rounded-xl font-bold w-full md:w-auto min-w-[200px]"
                    type="submit"
                    disabled={state.loading}
                >
                    {state.loading ? 'Sending Request...' : 'Send Message'}
                </button>
            </div>

            {state.message && (
                <div
                    className={`mt-6 p-4 rounded-xl text-center text-xs font-semibold border transition-all ${
                        state.ok
                            ? 'bg-green-500/10 border-green-500/30 text-green-500'
                            : 'bg-red-500/10 border-red-500/30 text-red-500'
                    }`}
                >
                    {state.message}
                </div>
            )}
        </form>
    )
}
