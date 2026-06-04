export default function Roadmap() {
  const phases = [
    { 
      phase: '01',
      title: 'Architecture & UX Blueprinting', 
      range: 'WEEK 1 - 2',
      desc: 'Requirement mapping, Figma high-fidelity UI layout, core architectural framework setup, and database schemas.'
    },
    { 
      phase: '02',
      title: 'Front-End Layout Engineering', 
      range: 'WEEK 3 - 5',
      desc: 'Component coding with Tailwind CSS, GSAP animation hooks, responsive layouts, and cross-browser visual validation.'
    },
    { 
      phase: '03',
      title: 'Back-End Core & API Gateways', 
      range: 'WEEK 6 - 8',
      desc: 'Serverless functions setup, database endpoints integration, Stripe/payment webhook controllers, and CMS connections.'
    },
    { 
      phase: '04',
      title: 'QA Audits & Production Deploy', 
      range: 'WEEK 9',
      desc: 'Lighthouse scoring audit, responsive edge-case checks, load testing, and production deployment on Vercel Edge networks.'
    },
  ]

  return (
    <section id="roadmap" className="py-20 relative overflow-hidden scroll-mt-20">
      {/* Glow highlight */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        
        {/* Header section */}
        <div className="roadmap-header text-center mb-16 flex flex-col items-center">
          <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2">Process Timeline</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Development Lifecycle
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-accent to-cyanGlow mt-4" />
        </div>

        {/* Timeline body */}
        <div className="relative mt-12 pl-8 md:pl-0">
          {/* Pure Tailwind Vertical Connector Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent via-cyanGlow to-accent/10 md:-translate-x-1/2" />

          {/* Timeline items list */}
          <div className="space-y-12">
            {phases.map((p, index) => {
              const isEven = index % 2 === 0
              return (
                <div key={p.title} className="roadmap-item relative flex flex-col md:flex-row items-start md:items-center">
                  
                  {/* Outer circle dot container - perfectly centered mathematically on mobile (left-1) and desktop */}
                  <div className="absolute left-1.5 md:left-1/2 w-5 h-5 rounded-full bg-darkBg border-2 border-accent flex items-center justify-center z-20 md:-translate-x-1/2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyanGlow animate-pulse" />
                  </div>

                  {/* Left Column (Desktop) */}
                  <div className={`w-full md:w-1/2 md:pr-12 md:text-right ${isEven ? 'md:order-1' : 'md:order-2 opacity-0 hidden md:block'}`} aria-hidden={!isEven}>
                    {isEven && (
                      <span className="text-xs font-bold tracking-widest text-cyanGlow bg-cyanGlow/10 px-3 py-1 rounded-full uppercase">
                        {p.range}
                      </span>
                    )}
                  </div>

                  {/* Right Column (Desktop - containing card) */}
                  <div className={`w-full md:w-1/2 ${isEven ? 'md:order-2 md:pl-12' : 'md:order-1 md:pr-12'}`}>
                    <div className="roadmap-card glass-card rounded-2xl p-6 border border-white/5 bg-darkCard/25 hover:border-accent/30 transition-all duration-300">
                      
                      {/* Mobile Range badge / Non-even desktop show */}
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[10px] font-bold text-accent tracking-widest uppercase">
                          Phase {p.phase}
                        </span>
                        <span className={`text-[10px] font-bold tracking-widest text-cyanGlow bg-cyanGlow/10 px-2 py-0.5 rounded uppercase ${isEven ? 'md:hidden' : ''}`}>
                          {p.range}
                        </span>
                      </div>

                      <h4 className="text-base md:text-lg font-bold text-white mb-2">{p.title}</h4>
                      <p className="text-xs text-muted leading-relaxed">{p.desc}</p>
                    </div>
                  </div>

                </div>
              )
            })}
          </div>

        </div>

      </div>
    </section>
  )
}
