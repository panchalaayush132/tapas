import { useEffect } from 'react'
import Head from 'next/head'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'

import Header from '../components/Header'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Pricing from '../components/Pricing'
import Roadmap from '../components/Roadmap'
import ContactForm from '../components/ContactForm'

export default function Home() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    // Register GSAP ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger)

    // Select all sections to animate
    const sections = document.querySelectorAll('.animate-section')

    const isMobile = window.innerWidth < 768

    sections.forEach((section) => {
      gsap.fromTo(
        section,
        {
          opacity: 0,
          y: isMobile ? 18 : 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: isMobile ? 0.5 : 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: isMobile ? 'top 92%' : 'top 85%', // trigger slightly sooner on mobile scroll
            toggleActions: 'play none none none',
          },
        }
      )
    })

    // Cleanup triggers on unmount
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <div className="bg-darkBg text-textColor min-h-screen selection:bg-accent/30 selection:text-white">
      <Head>
        <title>Tapas Devlabs — Premium Web Builders & Software Architects</title>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "name": "Tapas Devlabs",
              "image": "https://tapasdevlabs.com/logo.svg",
              "@id": "https://tapasdevlabs.com/#organization",
              "url": "https://tapasdevlabs.com",
              "telephone": "+917990386496",
              "email": "tapasdevlabs@gmail.com",
              "priceRange": "₹19999 - ₹199999",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Ahmedabad",
                "addressRegion": "Gujarat",
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 23.0225,
                "longitude": 72.5714
              },
              "sameAs": [
                "https://github.com/panchalaayush132/tapas"
              ],
              "offers": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Custom Web Applications Development"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Headless E-commerce Solutions"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "OTT Streaming Media Platforms"
                  }
                }
              ]
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "AntiGravity",
              "operatingSystem": "All",
              "applicationCategory": "DeveloperApplication",
              "description": "AntiGravity is an ultra-premium performance engineering utility designed for optimizing Core Web Vitals, automating builds, and scaling Next.js frameworks.",
              "offers": {
                "@type": "Offer",
                "price": "0.00",
                "priceCurrency": "USD"
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "ratingCount": "184"
              },
              "publisher": {
                "@type": "Organization",
                "name": "Tapas Devlabs",
                "url": "https://tapasdevlabs.com"
              }
            })
          }}
        />
      </Head>
      <Header />
      
      <main>
        {/* Hero section */}
        <Hero />

        {/* Services Section */}
        <div className="animate-section">
          <Services />
        </div>

        {/* Pricing Section */}
        <div className="animate-section">
          <Pricing />
        </div>

        {/* Roadmap Section */}
        <div className="animate-section">
          <Roadmap />
        </div>

        {/* Call to Action & Contact Section */}
        <section id="contact" className="py-20 relative overflow-hidden animate-section scroll-mt-20">
          <div id="contact-informative" className="absolute top-0" />
          <div id="contact-dynamic" className="absolute top-0" />
          <div id="contact-ecommerce" className="absolute top-0" />
          <div id="contact-ott" className="absolute top-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent pointer-events-none" />
          
          <div className="max-w-4xl mx-auto px-4 relative z-10">
            <div className="text-center mb-12 flex flex-col items-center">
              <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2">Get In Touch</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Ready to Build Your Project?
              </h2>
              <p className="text-muted text-sm mt-3 max-w-md leading-relaxed">
                No payment gateways — just tell us about your project.
              </p>
              <div className="h-[2px] w-12 bg-gradient-to-r from-accent to-cyanGlow mt-5" />
            </div>
            
            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
