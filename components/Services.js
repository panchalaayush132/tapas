export default function Services() {
  const items = [
    { 
      title: 'Custom Web Apps', 
      desc: 'Fast, secure, scalable applications built with cutting-edge architectures and pixel-perfect UI/UX.',
      icon: (
        <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    { 
      title: 'E-commerce Platforms', 
      desc: 'High-conversion, custom online stores with lightning-fast performance, automated workflows, and secure payment integrations.',
      icon: (
        <svg className="w-8 h-8 text-cyanGlow" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      )
    },
    { 
      title: 'OTT & Streaming Media', 
      desc: 'Scalable subscription platforms, gated video portals, live streaming systems, and rich content distribution hubs.',
      icon: (
        <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      )
    },
  ]

  return (
    <section id="services" className="py-20 relative overflow-hidden">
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
              
              <div className="mt-8 flex items-center text-xs font-bold text-cyanGlow group cursor-pointer">
                <span>Learn more</span>
                <svg className="w-4 h-4 ml-1 transform transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
