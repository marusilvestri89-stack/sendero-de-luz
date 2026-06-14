"use client"

import { useEffect, useRef, useState } from "react"
import { MessageCircle } from "lucide-react"

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="contacto"
      className="relative py-32 md:py-44 overflow-hidden"
    >
      {/* Organic layered background */}
      <div className="absolute inset-0 bg-secondary" />
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% 30%, rgba(184, 122, 99, 0.08) 0%, transparent 60%)',
        }}
      />
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 50% 40% at 20% 70%, rgba(248, 244, 238, 0.3) 0%, transparent 50%)',
        }}
      />
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 40% 30% at 80% 80%, rgba(248, 244, 238, 0.25) 0%, transparent 50%)',
        }}
      />

      {/* Top organic transition */}
      <div className="absolute top-0 left-0 right-0 h-24 pointer-events-none" style={{ transform: 'translateY(-1px)' }}>
        <svg 
          viewBox="0 0 1440 100" 
          fill="none" 
          preserveAspectRatio="none"
          className="absolute top-0 w-full h-full"
          style={{ transform: 'rotate(180deg)' }}
        >
          <path 
            d="M0,50 C360,90 720,20 1080,60 C1260,80 1380,40 1440,30 L1440,100 L0,100 Z" 
            fill="#E9DDD0"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <h2
          className={`font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Comenzá tu proceso
        </h2>
        
        <p
          className={`text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-14 leading-relaxed transition-all duration-1000 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Si sentís que es momento de regalarte un espacio para vos, estaré encantada de acompañarte.
        </p>

        {/* Premium WhatsApp Button */}
        <div
          className={`transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <a
           href="https://wa.me/5492932406677"
          
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 bg-primary hover:bg-[#9A614D] text-white rounded-full px-10 py-5 text-lg font-medium shadow-xl shadow-primary/25 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1"
          >
            <MessageCircle className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            <span>Comenzar mi proceso</span>
          </a>
        </div>

        {/* Subtle supporting text */}
        <p
          className={`mt-8 text-sm text-muted-foreground/70 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Respondo personalmente a cada mensaje
        </p>
      </div>

      {/* Bottom organic shapes for footer transition */}
      <div className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none">
        <svg 
          viewBox="0 0 1440 80" 
          fill="none" 
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-full"
        >
          <path 
            d="M0,40 C480,80 960,20 1440,50 L1440,80 L0,80 Z" 
            fill="#F8F4EE"
            opacity="0.5"
          />
          <path 
            d="M0,60 C360,40 720,70 1080,50 C1260,40 1380,55 1440,50 L1440,80 L0,80 Z" 
            fill="#F8F4EE"
          />
        </svg>
      </div>
    </section>
  )
}
