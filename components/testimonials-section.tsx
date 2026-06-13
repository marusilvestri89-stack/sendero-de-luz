"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    quote:
      "Llegué en un momento de mucho estrés y encontré un espacio donde pude detenerme, ordenar mis pensamientos y volver a conectar conmigo. Fue una experiencia muy valiosa.",
    name: "María",
    age: "38 años",
  },
  {
    quote:
      "Las sesiones me ayudaron a atravesar un período de cambios personales con más claridad y tranquilidad. Me sentí acompañado durante todo el proceso.",
    name: "Javier",
    age: "42 años",
  },
  {
    quote:
      "Lo que más valoro es la calidez y el respeto con el que se desarrolla cada encuentro. Me permitió observar situaciones de mi vida desde una perspectiva diferente.",
    name: "Laura",
    age: "35 años",
  },
  {
    quote:
      "Buscaba una herramienta para trabajar aspectos personales que sentía estancados. La experiencia superó mis expectativas y me ayudó a avanzar con más confianza.",
    name: "Martín",
    age: "47 años",
  },
  {
    quote:
      "Encontré un espacio seguro para escucharme y darme tiempo. Cada sesión me dejó herramientas que sigo aplicando en mi día a día.",
    name: "Carolina",
    age: "41 años",
  },
]

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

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

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      nextSlide()
    }, 6000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  const handleManualNavigation = (action: () => void) => {
    setIsAutoPlaying(false)
    action()
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  return (
    <section
      ref={sectionRef}
      id="experiencias"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Layered background */}
      <div className="absolute inset-0 bg-background" />
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(220, 199, 167, 0.15) 0%, transparent 60%)',
        }}
      />
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 40% 40% at 10% 20%, rgba(233, 221, 208, 0.3) 0%, transparent 50%)',
        }}
      />
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 30% 30% at 90% 80%, rgba(233, 221, 208, 0.25) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
        <h2
          className={`font-serif text-4xl md:text-5xl lg:text-6xl text-center text-foreground mb-16 md:mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Experiencias compartidas
        </h2>

        <div
          className={`relative transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Carousel Container */}
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-border/50 via-transparent to-border/30 overflow-hidden">
                    <div className="relative bg-gradient-to-br from-secondary via-secondary/90 to-accent/20 rounded-3xl p-10 md:p-16 text-center">
                      {/* Decorative quote marks */}
                      <div className="absolute top-6 left-8 md:top-8 md:left-12 font-serif text-7xl md:text-8xl text-primary/10 leading-none select-none">
                        {`"`}
                      </div>
                      
                      {/* Inner glow */}
                      <div 
                        className="absolute inset-0 rounded-3xl pointer-events-none"
                        style={{
                          background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.1) 0%, transparent 50%)',
                        }}
                      />
                      
                      <blockquote className="relative z-10 font-serif text-xl md:text-2xl lg:text-3xl text-foreground leading-relaxed mb-10 italic">
                        {testimonial.quote}
                      </blockquote>
                      
                      <div className="flex items-center justify-center gap-4">
                        <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
                        <div className="text-muted-foreground">
                          <span className="font-medium text-foreground">{testimonial.name}</span>
                          <span className="mx-2 text-primary/30">·</span>
                          <span className="text-sm">{testimonial.age}</span>
                        </div>
                        <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-12">
            <button
              className="w-12 h-12 rounded-full border border-border/80 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
              onClick={() => handleManualNavigation(prevSlide)}
              aria-label="Testimonio anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    index === currentIndex
                      ? "bg-primary w-8"
                      : "bg-border w-2 hover:bg-primary/50"
                  }`}
                  onClick={() => handleManualNavigation(() => setCurrentIndex(index))}
                  aria-label={`Ir al testimonio ${index + 1}`}
                />
              ))}
            </div>

            <button
              className="w-12 h-12 rounded-full border border-border/80 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
              onClick={() => handleManualNavigation(nextSlide)}
              aria-label="Siguiente testimonio"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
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
          <ellipse cx="250" cy="140" rx="350" ry="50" fill="#E9DDD0" opacity="0.3" />
          <ellipse cx="1150" cy="130" rx="400" ry="60" fill="#E9DDD0" opacity="0.25" />
          <path 
            d="M0,100 C360,60 720,120 1080,70 C1260,45 1380,80 1440,60 L1440,160 L0,160 Z" 
            fill="#E9DDD0"
            opacity="0.5"
          />
          <path 
            d="M0,130 C240,100 480,140 720,110 C960,80 1200,120 1440,90 L1440,160 L0,160 Z" 
            fill="#E9DDD0"
          />
        </svg>
      </div>
    </section>
  )
}
