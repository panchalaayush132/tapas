export default function Footer() {
  return (
    <footer className="w-full py-12 border-t border-white/5 mt-20 relative overflow-hidden bg-black/30">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 text-xs text-muted">
        
        {/* Brand Copyright */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <div className="flex items-center space-x-2 opacity-75 mb-1.5">
            <img src="/logo.png" alt="Tapas Devlabs" className="h-6 w-6 rounded object-contain" />
            <span className="font-bold text-white text-sm tracking-tight">Tapas Devlabs</span>
          </div>
          <div>© {new Date().getFullYear()} Tapas Devlabs. All rights reserved.</div>
        </div>

        {/* Contact details */}
        <div className="flex flex-col items-center md:items-end space-y-2 font-mono">
          <div className="hover:text-cyanGlow transition-colors duration-200 cursor-pointer">
            tapasdevlabs@gmail.com
          </div>
          <div className="hover:text-accent transition-colors duration-200 cursor-pointer">
            +91 79903 86496
          </div>
        </div>

      </div>
    </footer>
  )
}
