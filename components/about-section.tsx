"use client"

import { useEffect, useRef, useState } from "react"
import { Badge } from "@/components/ui/badge"

const credentials = [
  "+10 años de experiencia",
  "Reiki Usui",
  "Meditación",
  "Técnica Metamórfica",
  "Constelaciones Familiares",
]

export function AboutSection() {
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
      id="sobre-mi"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Organic background with flowing shapes */}
      <div className="absolute inset-0 bg-background" />
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 80% 20%, rgba(220, 199, 167, 0.25) 0%, transparent 60%)',
        }}
      />
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 50% 60% at 10% 70%, rgba(233, 221, 208, 0.4) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Visual Element */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="relative aspect-[4/5] bg-gradient-to-br from-secondary via-secondary/80 to-accent/30 rounded-3xl overflow-hidden">
              {/* Elegant abstract illustration */}
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 400 500"
                fill="none"
                preserveAspectRatio="xMidYMid slice"
              >
                {/* Background pattern */}
                <rect width="400" height="500" fill="url(#about-bg-gradient)" />
                <defs>
                  <linearGradient id="about-bg-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#E9DDD0" />
                    <stop offset="100%" stopColor="#DCC7A7" stopOpacity="0.5" />
                  </linearGradient>
                </defs>
                
                {/* Abstract organic shapes */}
                <ellipse cx="200" cy="180" rx="100" ry="130" fill="#B87A63" fillOpacity="0.15" />
                <ellipse cx="260" cy="260" rx="70" ry="90" fill="#DCC7A7" fillOpacity="0.4" />
                <ellipse cx="140" cy="340" rx="80" ry="60" fill="#B87A63" fillOpacity="0.1" />
                
                {/* Elegant flowing lines */}
                <path
                  d="M80 120 Q160 180 120 280 T180 420"
                  stroke="#2F2A26"
                  strokeWidth="0.75"
                  fill="none"
                  strokeOpacity="0.15"
                />
                <path
                  d="M320 80 Q260 160 300 260 T260 420"
                  stroke="#B87A63"
                  strokeWidth="1"
                  fill="none"
                  strokeOpacity="0.3"
                />
                <path
                  d="M200 60 Q240 140 200 240 T220 400"
                  stroke="#DCC7A7"
                  strokeWidth="1.5"
                  fill="none"
                  strokeOpacity="0.5"
                />
                
                {/* Decorative dots */}
                <circle cx="320" cy="100" r="3" fill="#B87A63" fillOpacity="0.5" />
                <circle cx="80" cy="400" r="2.5" fill="#B87A63" fillOpacity="0.4" />
                <circle cx="340" cy="360" r="4" fill="#DCC7A7" fillOpacity="0.6" />
                <circle cx="60" cy="200" r="2" fill="#B87A63" fillOpacity="0.3" />
              </svg>
            </div>
            
            {/* Floating accents */}
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
          </div>

          {/* Content - First Person */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-8">
              Sobre mí
            </h2>

            <div className="space-y-5 text-muted-foreground leading-relaxed text-lg">
              <p>
                Soy Florencia Méndez, terapeuta holística y acompañante de procesos de transformación personal.
              </p>
              <p>
                Desde hace más de diez años acompaño a personas que buscan reconectar con su esencia, encontrar mayor equilibrio y habitar su vida con más presencia, claridad y bienestar.
              </p>
              <p>
                A través de Reiki Usui, Meditación, Técnica Metamórfica y Constelaciones Familiares, ofrezco espacios de escucha y acompañamiento adaptados a las necesidades de cada persona, respetando la singularidad de cada proceso.
              </p>
              <p>
                Creo profundamente en el poder de la transformación consciente, en la importancia de escucharnos con amor y en la capacidad que todos tenemos para reconectar con nuestra propia luz interior.
              </p>
              <p className="text-foreground font-medium">
                Mi propósito es brindarte un espacio cálido, respetuoso y seguro donde puedas detenerte, escucharte y avanzar a tu propio ritmo.
              </p>
            </div>

            {/* Credentials */}
            <div className="flex flex-wrap gap-3 mt-10">
              {credentials.map((credential, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="bg-secondary/80 text-muted-foreground border border-border/50 px-4 py-2 text-sm font-normal rounded-full hover:bg-secondary hover:border-primary/30 transition-colors duration-300"
                >
                  {credential}
                </Badge>
              ))}
            </div>
          </div>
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
          <path 
            d="M0,80 C480,40 960,100 1440,60 L1440,120 L0,120 Z" 
            fill="#E9DDD0"
            opacity="0.5"
          />
          <path 
            d="M0,100 C360,70 720,110 1080,80 C1260,65 1380,90 1440,80 L1440,120 L0,120 Z" 
            fill="#E9DDD0"
          />
        </svg>
      </div>
    </section>
  )
}
