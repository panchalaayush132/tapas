import Header from '../components/Header'
import Footer from '../components/Footer'
import ContactForm from '../components/ContactForm'

export default function Contact() {
  return (
    <div className="min-h-screen bg-darkBg text-textColor flex flex-col justify-between">
      <Header />

      <main className="flex-grow pt-32 pb-16 relative">
        {/* Glow decor */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[50vw] h-[50vw] bg-accent/5 rounded-full filter blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12 flex flex-col items-center">
            <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2">Get In Touch</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Start Your Digital Shift
            </h1>
            <p className="text-muted text-sm md:text-base mt-4 max-w-lg leading-relaxed">
              No payment gateways — tell us about your project, and our architects will design a custom solution blueprint.
            </p>
            <div className="h-[2px] w-12 bg-gradient-to-r from-accent to-cyanGlow mt-6" />
          </div>

          <div className="grid grid-cols-1 gap-12">
            <ContactForm />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
