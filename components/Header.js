import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isHome, setIsHome] = useState(true)

  useEffect(() => {
    setIsHome(window.location.pathname === '/')
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isHeaderActive = scrolled || !isHome

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isHeaderActive 
        ? 'py-3 bg-darkBg/80 backdrop-blur-md border-b border-white/5 shadow-lg' 
        : 'py-5 bg-transparent'
    }`}>
      {/* Top accent glow line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-cyanGlow to-accent opacity-80" />

      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        <div className="brand flex items-center">
          <Link href="/" className="transition-transform duration-200 hover:scale-[1.02] flex items-center space-x-2.5">
            <img src="/logo.png" alt="Tapas Devlabs" className="h-8 w-8 rounded-lg object-contain" />
            <span className="font-extrabold text-white text-lg tracking-tight">Tapas Devlabs</span>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button 
          className="md:hidden p-2 text-textColor hover:text-accent transition-colors focus:outline-none" 
          onClick={() => setOpen(o => !o)} 
          aria-label="Toggle menu"
        >
          <div className="w-6 h-5 flex flex-col justify-between relative">
            <span className={`w-full h-[2px] bg-current transition-all duration-300 ${open ? 'rotate-45 translate-y-[9px]' : ''}`} />
            <span className={`w-full h-[2px] bg-current transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`w-full h-[2px] bg-current transition-all duration-300 ${open ? '-rotate-45 -translate-y-[9px]' : ''}`} />
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/#services" className="text-sm font-medium text-muted hover:text-white transition-colors duration-200 relative group">
            Services
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent transition-all duration-200 group-hover:w-full" />
          </Link>
          <Link href="/#pricing" className="text-sm font-medium text-muted hover:text-white transition-colors duration-200 relative group">
            Pricing
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent transition-all duration-200 group-hover:w-full" />
          </Link>
          <Link href="/#roadmap" className="text-sm font-medium text-muted hover:text-white transition-colors duration-200 relative group">
            Roadmap
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent transition-all duration-200 group-hover:w-full" />
          </Link>
          <Link href={isHome ? "#contact" : "/#contact"} className="btn-premium px-5 py-2 rounded-lg text-sm transition-all duration-300">
            Contact
          </Link>
        </nav>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`md:hidden absolute top-[100%] left-4 right-4 mt-2 transition-all duration-300 origin-top ${
        open ? 'transform scale-y-100 opacity-100' : 'transform scale-y-0 opacity-0 pointer-events-none'
      }`}>
        <nav className="glass-card bg-darkBg/95 border border-white/10 rounded-2xl p-6 flex flex-col space-y-4 shadow-2xl">
          <Link 
            href="/#services" 
            onClick={() => setOpen(false)}
            className="text-base font-semibold text-muted hover:text-white py-2 border-b border-white/5 transition-colors"
          >
            Services
          </Link>
          <Link 
            href="/#pricing" 
            onClick={() => setOpen(false)}
            className="text-base font-semibold text-muted hover:text-white py-2 border-b border-white/5 transition-colors"
          >
            Pricing
          </Link>
          <Link 
            href="/#roadmap" 
            onClick={() => setOpen(false)}
            className="text-base font-semibold text-muted hover:text-white py-2 border-b border-white/5 transition-colors"
          >
            Roadmap
          </Link>
          <Link 
            href={isHome ? "#contact" : "/#contact"} 
            onClick={() => setOpen(false)}
            className="btn-premium py-3 rounded-xl text-center font-bold text-sm"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  )
}
