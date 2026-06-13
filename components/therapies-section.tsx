"use client"

import { useEffect, useRef, useState } from "react"

const therapies = [
  {
    title: "Reiki Usui",
    subtitle: "Recuperar el equilibrio y disminuir el estrés",
    description:
      "El Reiki es una técnica japonesa de armonización energética que promueve estados de relajación profunda y bienestar integral. A través de la imposición de manos, ayuda a liberar tensiones, reducir el estrés y favorecer el equilibrio físico, emocional y energético.",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="1" opacity="0.2" />
        <circle cx="32" cy="32" r="16" stroke="currentColor" strokeWidth="1" opacity="0.35" />
        <circle cx="32" cy="32" r="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M32 8V16M32 48V56M8 32H16M48 32H56" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
        <path d="M32 28V36M28 32H36" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
  },
  {
    title: "Técnica Metamórfica",
    subtitle: "Liberar patrones y abrir espacio para el cambio",
    description:
      "La Técnica Metamórfica es una herramienta suave y profunda que trabaja sobre patrones, bloqueos y condicionamientos adquiridos a lo largo de la vida. Mediante un contacto delicado en pies, manos y cabeza, facilita procesos de transformación interior.",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <path
          d="M12 52C12 52 20 40 32 32C44 24 52 12 52 12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="12" cy="52" r="5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="52" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M22 44L26 40M38 24L42 20" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
        <circle cx="32" cy="32" r="3" fill="currentColor" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: "Constelaciones Familiares",
    subtitle: "Comprender aquello que influye en nuestra historia",
    description:
      "Las Constelaciones Familiares permiten observar dinámicas, vínculos y patrones que pueden estar influyendo en diferentes aspectos de nuestra vida. A través de este trabajo es posible ganar comprensión y ampliar la mirada sobre determinadas situaciones.",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <circle cx="32" cy="14" r="6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="14" cy="50" r="6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M32 20V30" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        <path d="M26 36L18 46M38 36L46 46" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
        <path d="M20 50H44" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.25" />
        <circle cx="32" cy="34" r="4" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      </svg>
    ),
  },
  {
    title: "Meditación",
    subtitle: "Cultivar presencia y calma interior",
    description:
      "La meditación es una práctica que invita a detenerse, observar y desarrollar una relación más consciente con uno mismo. Ayuda a reducir el estrés, mejorar la concentración y generar mayor equilibrio emocional en la vida cotidiana.",
    icon: (
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
        <ellipse cx="32" cy="54" rx="18" ry="4" stroke="currentColor" strokeWidth="1" opacity="0.2" />
        <path
          d="M32 10C32 10 18 26 18 38C18 44 24 52 32 52C40 52 46 44 46 38C46 26 32 10 32 10Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="32" r="6" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <circle cx="32" cy="32" r="2" fill="currentColor" opacity="0.5" />
      </svg>
    ),
  },
]

export function TherapiesSection() {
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
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="terapias"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Premium layered background */}
      <div className="absolute inset-0 bg-secondary" />
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 20% 30%, rgba(184, 122, 99, 0.08) 0%, transparent 50%)',
        }}
      />
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 50% 50% at 80% 70%, rgba(220, 199, 167, 0.2) 0%, transparent 50%)',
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
            d="M0,60 C360,100 720,20 1080,60 C1260,80 1380,40 1440,30 L1440,100 L0,100 Z" 
            fill="#E9DDD0"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 md:mb-20">
          <h2
            className={`font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Terapias
          </h2>
          <p
            className={`text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto transition-all duration-1000 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Herramientas para acompañar tu proceso de bienestar
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {therapies.map((therapy, index) => (
            <div
              key={index}
              className={`group relative transition-all duration-700 cursor-pointer ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              } ${hoveredIndex === index ? "-translate-y-2" : ""}`}
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Card with gradient border */}
              <div className="relative h-full rounded-3xl p-[1px] bg-gradient-to-br from-border/80 via-transparent to-border/40 overflow-hidden">
                <div className="relative h-full bg-gradient-to-br from-background via-background to-secondary/20 rounded-3xl p-8 md:p-10">
                  {/* Hover gradient overlay */}
                  <div 
                    className={`absolute inset-0 rounded-3xl transition-opacity duration-500 ${
                      hoveredIndex === index ? "opacity-100" : "opacity-0"
                    }`}
                    style={{
                      background: 'radial-gradient(circle at 30% 30%, rgba(184, 122, 99, 0.06) 0%, transparent 50%)',
                    }}
                  />
                  
                  <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-8">
                    {/* Icon container */}
                    <div className="flex-shrink-0">
                      <div className={`w-20 h-20 md:w-24 md:h-24 text-primary transition-all duration-500 ${
                        hoveredIndex === index ? "scale-110 text-[#9A614D]" : ""
                      }`}>
                        {therapy.icon}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <h3 className={`font-serif text-2xl md:text-3xl font-normal text-foreground mb-2 transition-colors duration-300 ${
                        hoveredIndex === index ? "text-primary" : ""
                      }`}>
                        {therapy.title}
                      </h3>
                      <p className="text-primary/90 font-medium text-sm md:text-base mb-4 tracking-wide">
                        {therapy.subtitle}
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        {therapy.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom accent line */}
                  <div className={`absolute bottom-0 left-8 right-8 h-px transition-opacity duration-500 ${
                    hoveredIndex === index ? "opacity-100" : "opacity-0"
                  }`} style={{ background: 'linear-gradient(to right, transparent, rgba(184, 122, 99, 0.4), transparent)' }} />
                </div>
              </div>
              
              {/* Shadow */}
              <div 
                className={`absolute inset-0 -z-10 rounded-3xl transition-all duration-500 ${
                  hoveredIndex === index 
                    ? "shadow-2xl shadow-primary/10" 
                    : "shadow-lg shadow-foreground/5"
                }`} 
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom organic transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none">
        <svg 
          viewBox="0 0 1440 120" 
          fill="none" 
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-full"
        >
          <ellipse cx="400" cy="100" rx="300" ry="40" fill="#F8F4EE" opacity="0.4" />
          <ellipse cx="1000" cy="110" rx="400" ry="30" fill="#F8F4EE" opacity="0.3" />
          <path 
            d="M0,80 C240,40 480,100 720,60 C960,20 1200,80 1440,50 L1440,120 L0,120 Z" 
            fill="#F8F4EE"
            opacity="0.6"
          />
          <path 
            d="M0,100 C360,60 720,110 1080,70 C1260,50 1380,80 1440,70 L1440,120 L0,120 Z" 
            fill="#F8F4EE"
          />
        </svg>
      </div>
    </section>
  )
}
