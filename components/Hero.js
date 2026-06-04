import dynamic from 'next/dynamic'
import { useState, useEffect } from 'react'

const HeroCanvas = dynamic(() => import('./HeroCanvas'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#050508] pointer-events-none z-0" />
})

export default function Hero() {
  const [load3D, setLoad3D] = useState(false)

  useEffect(() => {
    // Wait for idle task manager or slight timeout to initialize heavy WebGL context
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => setLoad3D(true))
    } else {
      const timer = setTimeout(() => setLoad3D(true), 1000)
      return () => clearTimeout(timer)
    }
  }, [])

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Three.js 3D Background (dynamically loaded) */}
      {load3D && <HeroCanvas />}

      {/* Decorative Glow Elements */}
      <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] bg-accent/15 rounded-full filter blur-[100px] animate-glow pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[25vw] h-[25vw] bg-cyanGlow/10 rounded-full filter blur-[80px] animate-glow pointer-events-none" style={{ animationDelay: '-4s' }} />

      <div className="max-w-4xl mx-auto px-4 w-full relative z-10 text-center flex flex-col items-center">
        {/* Copy Column */}
        <div className="flex flex-col items-center">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-cyanGlow mb-6 shadow-inner animate-pulse">
            <span className="w-2 h-2 rounded-full bg-cyanGlow" />
            <span>Next-Gen Web Architecture</span>
          </div>

          <h1 className="hero-title text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight text-white mb-6">
            World-class websites.<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent via-textColor to-cyanGlow">
              Built for growth.
            </span>
          </h1>

          <p className="hero-lead text-base sm:text-lg md:text-xl text-muted max-w-2xl mb-10 leading-relaxed">
            Tapas Devlabs designs ultra-premium web experiences, optimized for performance, security and conversion.
          </p>

          <div className="hero-ctas flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
            <a href="#contact" className="btn-premium px-8 py-4 rounded-xl text-base w-full sm:w-auto text-center font-bold">
              Start your project
            </a>
            <a href="#services" className="btn-outline px-8 py-4 rounded-xl text-base w-full sm:w-auto text-center font-semibold">
              Explore services
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
