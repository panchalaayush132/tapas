import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { ArrowRight, CaretDown } from '@phosphor-icons/react'
import { gujaratCities } from '../data/gujarat'

const moduleNames = {
    gsap: 'Bespoke GSAP choreography',
    cms: 'Editable headless CMS',
    seo: 'Schema.org & dynamic OG cards',
    multi: 'Multi-language routing',
}

export default function ContactForm({ preSelectedTier }) {
    const router = useRouter()
    const [state, setState] = useState({ loading: false, ok: null, message: '' })
    const [selectedTier, setSelectedTier] = useState(preSelectedTier || 'Select a scope')
    const [brief, setBrief] = useState('')

    useEffect(() => {
        if (preSelectedTier) {
            setSelectedTier(preSelectedTier)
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
        const mods = router.query.modules
        if (typeof mods === 'string' && mods.trim()) {
            const labels = mods
                .split(',')
                .map((id) => moduleNames[id.trim()])
                .filter(Boolean)
            if (labels.length) {
                setBrief((prev) =>
                    prev
                        ? prev
                        : `Interested modules: ${labels.join(', ')}.\n\nProject details: `
                )
            }
        }
    }, [router.isReady, router.query.tier, router.query.modules, preSelectedTier])

    async function submit(e) {
        e.preventDefault()
        const fd = new FormData(e.target)
        const body = Object.fromEntries(fd.entries())
        setState({ loading: true, ok: null, message: '' })
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            })
            const data = await res.json()
            if (res.ok) {
                setState({
                    loading: false,
                    ok: true,
                    message: 'Received! Dhanyavaad — the founders will reply within one business day (usually much faster on WhatsApp).',
                })
                e.target.reset()
                setBrief('')
                setSelectedTier('Select a scope')
            } else {
                setState({
                    loading: false,
                    ok: false,
                    message: data?.error || 'Could not submit right now. Please email us directly.',
                })
            }
        } catch (err) {
            setState({ loading: false, ok: false, message: err.message })
        }
    }

    return (
        <form onSubmit={submit} className="surface-card rounded-xl p-6 md:p-9" id="contact">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                    <label htmlFor="contact-name" className="block eyebrow mb-2">
                        Full Name
                    </label>
                    <input
                        id="contact-name"
                        name="name"
                        placeholder="Your name"
                        required
                        className="field-input"
                    />
                </div>
                <div>
                    <label htmlFor="contact-company" className="block eyebrow mb-2">
                        Company (Optional)
                    </label>
                    <input
                        id="contact-company"
                        name="company"
                        placeholder="Organization name"
                        className="field-input"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                    <label htmlFor="contact-email" className="block eyebrow mb-2">
                        Email Address
                    </label>
                    <input
                        id="contact-email"
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        required
                        className="field-input"
                    />
                </div>
                <div>
                    <label htmlFor="contact-phone" className="block eyebrow mb-2">
                        Phone (Optional)
                    </label>
                    <input
                        id="contact-phone"
                        name="phone"
                        placeholder="+91 ..."
                        className="field-input"
                    />
                </div>
            </div>

            <div className="mb-5">
                <label htmlFor="contact-tier" className="block eyebrow mb-2">
                    Project Scope
                </label>
                <div className="relative">
                    <select
                        id="contact-tier"
                        name="tier"
                        value={selectedTier}
                        onChange={(e) => setSelectedTier(e.target.value)}
                        className="field-input appearance-none cursor-pointer pr-10"
                    >
                        <option>Select a scope</option>
                        <option>Informative</option>
                        <option>Dynamic</option>
                        <option>E-commerce</option>
                        <option>OTT</option>
                        <option>Custom / Not Sure</option>
                    </select>
                    <CaretDown
                        size={15}
                        weight="regular"
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
                <div>
                    <label htmlFor="contact-city" className="block eyebrow mb-2">
                        Your City in Gujarat
                    </label>
                    <div className="relative">
                        <select id="contact-city" name="city" className="field-input appearance-none cursor-pointer pr-10" defaultValue="">
                            <option value="" disabled>Select city</option>
                            {gujaratCities.map((c) => (
                                <option key={c.slug} value={c.name}>{c.name}</option>
                            ))}
                            <option value="Other (Outside Gujarat)">Other</option>
                        </select>
                        <CaretDown size={15} weight="regular" aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" />
                    </div>
                </div>
                <div>
                    <label htmlFor="contact-budget" className="block eyebrow mb-2">
                        Budget Range
                    </label>
                    <div className="relative">
                        <select id="contact-budget" name="budget" className="field-input appearance-none cursor-pointer pr-10" defaultValue="">
                            <option value="" disabled>Select budget</option>
                            <option>₹7,999 – ₹15,000</option>
                            <option>₹15,000 – ₹50,000</option>
                            <option>₹50,000 – ₹1,50,000</option>
                            <option>₹1,50,000+</option>
                            <option>Not sure yet</option>
                        </select>
                        <CaretDown size={15} weight="regular" aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" />
                    </div>
                </div>
                <div>
                    <label htmlFor="contact-preferred" className="block eyebrow mb-2">
                        Preferred Reply Via
                    </label>
                    <div className="relative">
                        <select id="contact-preferred" name="preferredContact" className="field-input appearance-none cursor-pointer pr-10" defaultValue="WhatsApp">
                            <option>WhatsApp</option>
                            <option>Phone Call</option>
                            <option>Email</option>
                        </select>
                        <CaretDown size={15} weight="regular" aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" />
                    </div>
                </div>
            </div>

            <div className="mb-6">
                <label htmlFor="contact-message" className="block eyebrow mb-2">
                    Project Brief
                </label>
                <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    required
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="What are you building, what is your target timeline, and is there an existing site or reference?"
                    className="field-input resize-y"
                />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <button
                    className="btn-primary px-6 py-3.5 rounded-md text-sm"
                    type="submit"
                    disabled={state.loading}
                >
                    <span>{state.loading ? 'Sending…' : 'Send inquiry'}</span>
                    <ArrowRight size={15} weight="regular" aria-hidden="true" />
                </button>
                <span className="text-xs text-muted">Direct reply from the founders.</span>
            </div>

            <div aria-live="polite">
                {state.message && (
                    <div
                        className={`mt-5 px-4 py-3 rounded-md text-xs font-medium border ${
                            state.ok
                                ? 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)]'
                                : 'border-red-500/40 bg-red-500/5 text-red-600 dark:text-red-400'
                        }`}
                    >
                        {state.message}
                    </div>
                )}
            </div>
        </form>
    )
}
