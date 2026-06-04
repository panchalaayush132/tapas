export default function Pricing() {
  const tiers = [
    { 
      name: 'Informative', 
      price: '₹19,999', 
      desc: 'Single-page or high-conversion landing site.',
      features: [
        'Single-page layout',
        'Next.js static site generation',
        'Tailwind CSS & custom animation',
        'Sleek lead-capture form',
        'Basic SEO optimization'
      ],
      popular: false
    },
    { 
      name: 'Dynamic', 
      price: '₹49,999', 
      desc: 'CMS-driven marketing or corporate web portal.',
      features: [
        'Multi-page architecture',
        'Headless CMS (Sanity / Strapi)',
        'GSAP animations & micro-interactions',
        'Dynamic blog or portfolio',
        'Advanced SEO config & analytics'
      ],
      popular: false
    },
    { 
      name: 'E-commerce', 
      price: '₹99,999', 
      desc: 'Full-featured online store with payment integrations.',
      features: [
        'Custom catalog & shopping cart',
        'Stripe & Razorpay payment gateway',
        'Admin inventory management',
        'Automated order email templates',
        'Optimized one-page checkout'
      ],
      popular: true // Highlight this one
    },
    { 
      name: 'OTT & Streaming', 
      price: '₹1,99,999', 
      desc: 'Custom video-on-demand or gated streaming portal.',
      features: [
        'Secure video playback engine',
        'Gated subscription tiers',
        'User dashboard & watchlist',
        'CDN media hosting architecture',
        'Nodemailer admin integrations'
      ],
      popular: false
    }
  ]

  return (
    <section id="pricing" className="py-20 relative overflow-hidden bg-white/[0.01] scroll-mt-20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[30vw] bg-accent/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Header section */}
        <div className="pricing-header text-center mb-16 flex flex-col items-center">
          <span className="text-xs font-bold uppercase tracking-widest text-cyanGlow mb-2">Pricing Models</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Transparent Project Packages
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-cyanGlow to-accent mt-4" />
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map(t => (
            <div 
              key={t.name}
              className={`pricing-card relative rounded-2xl p-6 md:p-8 flex flex-col justify-between border transition-all duration-300 ${
                t.popular 
                  ? 'bg-gradient-to-b from-accent/10 to-transparent border-accent shadow-[0_0_30px_rgba(124,92,255,0.15)] md:scale-[1.03] z-10' 
                  : 'bg-darkCard/20 border-white/5 hover:border-white/15'
              }`}
            >
              {/* "Popular" floating badge */}
              {t.popular && (
                <span className="absolute -top-3 right-6 bg-accent text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-md">
                  Most Popular
                </span>
              )}

              <div>
                <h3 className="text-lg font-bold text-white mb-2">{t.name}</h3>
                <p className="text-xs text-muted mb-6 leading-relaxed min-h-[36px]">{t.desc}</p>
                
                <div className="flex items-baseline space-x-1 mb-6">
                  <span className="text-3xl md:text-4xl font-black text-white">{t.price}</span>
                  <span className="text-xs text-muted font-medium">/ project</span>
                </div>

                <div className="h-[1px] w-full bg-white/5 mb-6" />

                {/* Features list */}
                <ul className="space-y-3.5 mb-8">
                  {t.features.map((f, idx) => (
                    <li key={idx} className="flex items-start text-xs text-textColor leading-tight">
                      <svg className={`w-4 h-4 mr-2 shrink-0 ${t.popular ? 'text-accent' : 'text-cyanGlow'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a 
                href={
                  t.name === 'Informative' ? '#contact-informative' :
                  t.name === 'Dynamic' ? '#contact-dynamic' :
                  t.name === 'E-commerce' ? '#contact-ecommerce' :
                  '#contact-ott'
                } 
                className={`w-full py-3 rounded-xl text-xs font-bold text-center transition-all duration-300 block ${
                  t.popular 
                    ? 'btn-premium' 
                    : 'bg-white/5 border border-white/10 hover:border-cyanGlow text-white hover:bg-white/10'
                }`}
              >
                Choose {t.name}
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
