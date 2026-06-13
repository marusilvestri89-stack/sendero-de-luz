"use client"

import { useEffect, useRef, useState } from "react"

const intentions = [
  {
    title: "Encontrar más calma",
    description: "Reducir la ansiedad y el ruido mental",
    icon: (
      <svg viewBox="0 0 56 56" className="w-full h-full" fill="none">
        <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="1" opacity="0.2" />
        <circle cx="28" cy="28" r="16" stroke="currentColor" strokeWidth="1" opacity="0.3" />
        <path 
          d="M28 12C28 12 18 22 18 30C18 35.523 22.477 40 28 40C33.523 40 38 35.523 38 30C38 22 28 12 28 12Z" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path 
          d="M28 34V28M28 28L25 31M28 28L31 31" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />
      </svg>
    ),
  },
  {
    title: "Atravesar un cambio",
    description: "Acompañamiento en momentos de transición",
    icon: (
      <svg viewBox="0 0 56 56" className="w-full h-full" fill="none">
        <path 
          d="M8 28C8 28 16 18 28 18C40 18 48 28 48 28C48 28 40 38 28 38C16 38 8 28 8 28Z" 
          stroke="currentColor" 
          strokeWidth="1" 
          opacity="0.2"
        />
        <path 
          d="M12 28H44M44 28L36 20M44 28L36 36" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="28" r="4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M20 24L24 28L20 32" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
      </svg>
    ),
  },
  {
    title: "Reconectar con vos mismo",
    description: "Volver al centro y escucharte",
    icon: (
      <svg viewBox="0 0 56 56" className="w-full h-full" fill="none">
        <circle cx="28" cy="28" r="22" stroke="currentColor" strokeWidth="1" opacity="0.15" />
        <circle cx="28" cy="28" r="16" stroke="currentColor" strokeWidth="1" opacity="0.25" />
        <circle cx="28" cy="28" r="10" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
        <circle cx="28" cy="28" r="4" fill="currentColor" opacity="0.8" />
        <path d="M28 6V12M28 44V50M6 28H12M44 28H50" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: "Encontrar mayor equilibrio",
    description: "Armonizar cuerpo, mente y emociones",
    icon: (
      <svg viewBox="0 0 56 56" className="w-full h-full" fill="none">
        <path d="M28 8V48" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.2" />
        <path d="M28 14V42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M14 22L28 16L42 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="14" cy="34" r="6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="42" cy="34" r="6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M14 28V34M42 28V34" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
  },
]

export function IntroductionSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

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
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Layered organic background */}
      <div className="absolute inset-0 bg-background" />
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(233, 221, 208, 0.5) 0%, transparent 60%)',
        }}
      />
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 20% 80%, rgba(220, 199, 167, 0.2) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        <h2
          className={`font-serif text-4xl md:text-5xl lg:text-6xl text-center text-foreground mb-6 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          ¿Qué estás buscando hoy?
        </h2>
        
        <p
          className={`text-center text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-16 transition-all duration-1000 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Cada proceso es único. Encontrá el camino que resuena con vos.
        </p>

        {/* Premium Intention Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-20">
          {intentions.map((intention, index) => (
            <div
              key={index}
              className={`group relative cursor-pointer transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              } ${hoveredIndex === index ? "-translate-y-3" : ""}`}
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Card with gradient border effect */}
              <div className="relative h-full rounded-2xl p-[1px] bg-gradient-to-br from-border via-transparent to-border/50 overflow-hidden">
                <div className="relative h-full bg-gradient-to-br from-background via-background to-secondary/30 rounded-2xl p-6 md:p-8">
                  {/* Hover glow overlay */}
                  <div 
                    className={`absolute inset-0 rounded-2xl transition-opacity duration-500 ${
                      hoveredIndex === index ? "opacity-100" : "opacity-0"
                    }`}
                    style={{
                      background: 'radial-gradient(circle at 50% 30%, rgba(184, 122, 99, 0.08) 0%, transparent 60%)',
                    }}
                  />
                  
                  {/* Inner highlight on hover */}
                  <div 
                    className={`absolute inset-0 rounded-2xl transition-opacity duration-500 ${
                      hoveredIndex === index ? "opacity-100" : "opacity-0"
                    }`}
                    style={{
                      background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%)',
                    }}
                  />
                  
                  <div className="relative z-10 flex flex-col items-center text-center">
                    {/* Icon with premium styling */}
                    <div 
                      className={`w-14 h-14 md:w-16 md:h-16 text-primary mb-5 transition-all duration-500 ${
                        hoveredIndex === index ? "scale-110 text-[#9A614D]" : ""
                      }`}
                    >
                      {intention.icon}
                    </div>
                    
                    <h3 className={`font-serif text-lg md:text-xl text-foreground leading-tight mb-2 transition-colors duration-300 ${
                      hoveredIndex === index ? "text-primary" : ""
                    }`}>
                      {intention.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground/80 leading-relaxed">
                      {intention.description}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Shadow that grows on hover */}
              <div 
                className={`absolute inset-0 -z-10 rounded-2xl transition-all duration-500 ${
                  hoveredIndex === index 
                    ? "shadow-2xl shadow-primary/15 blur-sm scale-105" 
                    : "shadow-lg shadow-foreground/5"
                }`} 
              />
            </div>
          ))}
        </div>

        {/* Refined editorial paragraph */}
        <div
          className={`max-w-4xl mx-auto transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="relative">
            {/* Decorative line */}
            <div className="absolute left-1/2 -translate-x-1/2 -top-10 w-px h-8 bg-gradient-to-b from-transparent via-primary/30 to-primary/10" />
            
            <div className="text-center px-4 md:px-12">
              <p className="font-serif text-2xl md:text-3xl text-foreground leading-relaxed mb-4 text-balance">
                Las terapias holísticas ofrecen un espacio para detenerse y escuchar.
              </p>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Un camino para recuperar el equilibrio desde una mirada integral que contempla cuerpo, mente, emociones y energía.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom organic transition */}
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none">
        <svg 
          viewBox="0 0 1440 160" 
          fill="none" 
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-full"
        >
          <ellipse cx="300" cy="140" rx="400" ry="60" fill="#E9DDD0" opacity="0.4" />
          <ellipse cx="1100" cy="150" rx="500" ry="50" fill="#E9DDD0" opacity="0.3" />
          <path 
            d="M0,100 C240,60 480,120 720,80 C960,40 1200,100 1440,60 L1440,160 L0,160 Z" 
            fill="#F8F4EE"
            opacity="0.5"
          />
          <path 
            d="M0,120 C360,80 720,140 1080,100 C1260,80 1380,110 1440,100 L1440,160 L0,160 Z" 
            fill="#F8F4EE"
          />
        </svg>
      </div>
    </section>
  )
}
