import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'

export default function Services() {
  const [activeModal, setActiveModal] = useState(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Prevent scroll when modal is open
  useEffect(() => {
    if (activeModal !== null) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [activeModal])

  const items = [
    { 
      id: 'web-apps',
      title: 'Custom Web Apps', 
      desc: 'Fast, secure, scalable applications built with cutting-edge architectures and pixel-perfect UI/UX.',
      details: {
        tagline: 'Tailored solutions for your digital product ideas.',
        fullDesc: 'We construct high-performance single page and multi-page web applications tailored to your specific workflow. Built from the ground up, our apps emphasize lightning-fast loading, military-grade security, and responsiveness.',
        stack: ['Next.js (App / Pages Router)', 'React / TypeScript', 'Node.js & Express', 'Prisma ORM', 'PostgreSQL / MongoDB', 'Tailwind CSS'],
        deliverables: [
          'SEO semantic HTML structure',
          'Production build with edge-cached SSR',
          'Full database structure and API endpoints',
          'Admin dashboard with role-based access control',
          'Responsive design tested on 15+ device profiles'
        ],
        duration: '3 - 6 Weeks'
      },
      icon: (
        <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    { 
      id: 'ecommerce',
      title: 'E-commerce Platforms', 
      desc: 'High-conversion, custom online stores with lightning-fast performance, automated workflows, and secure payment integrations.',
      details: {
        tagline: 'Turn visitors into customers with a frictionless checkout.',
        fullDesc: 'Custom-built store architectures engineered to load in milliseconds, handle traffic spikes during sales events, and maximize your average order value (AOV) with sleek UX components.',
        stack: ['Next.js Commerce', 'Shopify Plus / Headless API', 'Stripe & Razorpay Integration', 'Algolia AI Search', 'Vercel Serverless', 'PostgreSQL'],
        deliverables: [
          'Hyper-fast interactive product catalog',
          'One-click custom cart drawer (side cart)',
          'Automated transactional emails (order placement, checkout recovery)',
          'Full discount code engine and customer billing dashboard',
          'Inventory API synchronization with ERPs'
        ],
        duration: '5 - 8 Weeks'
      },
      icon: (
        <svg className="w-8 h-8 text-cyanGlow" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      )
    },
    { 
      id: 'ott',
      title: 'OTT & Streaming Media', 
      desc: 'Scalable subscription platforms, gated video portals, live streaming systems, and rich content distribution hubs.',
      details: {
        tagline: 'Deliver premium content globally at scale with zero buffering.',
        fullDesc: 'Enterprise-grade streaming platforms featuring secure user account locks, watchlist databases, high-fidelity player layouts, and cloud transcoding automation pipelines.',
        stack: ['Mux / Cloudflare Stream', 'AWS MediaConvert', 'JWT Gated Video Playback', 'Stripe Subscription Billing', 'Express & Redis', 'Amazon S3'],
        deliverables: [
          'Adaptive Bitrate Player (HLS / DASH)',
          'Watchlist database and user profiles management',
          'Content authorization gates (token-based signatures)',
          'Automated transcoding on video upload',
          'Globally optimized CDN delivery setup (Cloudfront)'
        ],
        duration: '8 - 12 Weeks'
      },
      icon: (
        <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      )
    },
  ]

  return (
    <section id="services" className="py-20 relative overflow-hidden scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Header section */}
        <div className="services-header text-center mb-16 flex flex-col items-center">
          <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2">Capabilities</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Specialized Development Services
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-accent to-cyanGlow mt-4" />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map(i => (
            <div 
              key={i.title} 
              className="services-card glass-card glow-hover rounded-2xl p-8 flex flex-col justify-between border border-white/5 bg-darkCard/30"
            >
              <div>
                <div className="mb-6 w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  {i.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{i.title}</h3>
                <p className="text-muted leading-relaxed text-sm">{i.desc}</p>
              </div>
              
              <button 
                onClick={() => setActiveModal(i)}
                className="mt-8 flex items-center text-xs font-bold text-cyanGlow group cursor-pointer border-0 bg-transparent text-left focus:outline-none"
              >
                <span>Learn details</span>
                <svg className="w-4 h-4 ml-1 transform transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          ))}
        </div>

      </div>

      {/* Interactive Detail Modal Drawer */}
      {activeModal && mounted && createPortal(
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-center items-center p-4">
          {/* Transparent click catcher behind card to close modal */}
          <div 
            onClick={() => setActiveModal(null)}
            className="absolute inset-0 z-0 bg-transparent"
          />

          {/* Modal Container */}
          <div className="relative z-10 glass-card border border-white/10 w-full max-w-2xl rounded-3xl p-6 md:p-10 shadow-2xl bg-darkBg/95 max-h-[90vh] overflow-y-auto animate-float" style={{ animationDuration: '4s' }}>
            {/* Top color accent strip */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-accent to-cyanGlow" />

            {/* Close Button */}
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/5 text-muted hover:text-white transition-colors focus:outline-none"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header info */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                {activeModal.icon}
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-accent">Service Profile</span>
                <h3 className="text-2xl font-black text-white leading-none">{activeModal.title}</h3>
              </div>
            </div>

            <p className="text-cyanGlow font-semibold text-sm mb-4">{activeModal.details.tagline}</p>
            <p className="text-muted text-sm leading-relaxed mb-6">{activeModal.details.fullDesc}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Tech Stack List */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3 flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mr-2" />
                  Engineering Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModal.details.stack.map(s => (
                    <span key={s} className="text-xs bg-white/5 border border-white/10 rounded px-2.5 py-1 text-textColor font-mono">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Delivery Speed */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3 flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyanGlow mr-2" />
                  Lifecycle Target
                </h4>
                <div className="text-2xl font-bold text-white font-mono">{activeModal.details.duration}</div>
                <p className="text-[10px] text-muted mt-1 leading-normal">From architecture blueprints to final security audits.</p>
              </div>
            </div>

            {/* Deliverables List */}
            <div className="mb-8">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mr-2" />
                Included Deliverables
              </h4>
              <ul className="space-y-3">
                {activeModal.details.deliverables.map((d, index) => (
                  <li key={index} className="flex items-start text-xs text-muted leading-relaxed">
                    <svg className="w-4 h-4 text-cyanGlow mr-2.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Call To Action */}
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a 
                href="#contact" 
                onClick={() => setActiveModal(null)}
                className="btn-premium py-3.5 px-8 rounded-xl font-bold text-xs text-center w-full sm:w-auto"
              >
                Request Consultation
              </a>
              <button 
                onClick={() => setActiveModal(null)}
                className="btn-outline py-3.5 px-8 rounded-xl font-semibold text-xs text-center w-full sm:w-auto"
              >
                Close Details
              </button>
            </div>

          </div>
        </div>
      , document.body)}
    </section>
  )
}
