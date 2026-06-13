import Link from "next/link"
import { Button } from "@/components/ui/button"
import { OrganicShapes } from "@/components/organic-shapes"

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F8F4EE] via-[#E9DDD0] to-[#F8F4EE]" />
      
      {/* Layered radial gradients for depth */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 30% 20%, rgba(184, 122, 99, 0.08) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(220, 199, 167, 0.15) 0%, transparent 50%)',
        }}
      />

      {/* Organic Background Shapes */}
      <OrganicShapes />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center">
        {/* Brand */}
        <div className="opacity-0 animate-fade-in-up">
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-light tracking-tight text-foreground mb-4">
            Sendero de Luz
          </h1>
          <p className="text-xs md:text-sm tracking-[0.4em] uppercase text-muted-foreground/80 mb-16">
            Espacio de bienestar y transformación personal
          </p>
        </div>

        {/* Headline - larger and more impactful */}
        <p className="opacity-0 animate-fade-in-up animation-delay-200 max-w-3xl mx-auto text-xl md:text-2xl lg:text-3xl font-serif text-foreground leading-relaxed mb-14">
          Un espacio para reconectar con vos mismo, encontrar mayor equilibrio y transitar tus procesos con acompañamiento, presencia y escucha.
        </p>

        {/* CTA Buttons */}
        <div className="opacity-0 animate-fade-in-up animation-delay-400 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-[#9A614D] text-primary-foreground rounded-full px-10 py-7 text-base font-medium shadow-lg shadow-primary/20 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
          >
            <Link href="#contacto">Comenzar mi proceso</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-2 border-foreground/20 hover:border-foreground/40 hover:bg-foreground/5 text-foreground rounded-full px-10 py-7 text-base transition-all duration-300"
          >
            <Link href="#terapias">Conocer más</Link>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator - just the line */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in animation-delay-800">
        <div className="w-px h-16 bg-gradient-to-b from-primary/40 via-primary/20 to-transparent" />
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
            d="M0,60 C360,120 720,40 1080,80 C1260,100 1380,60 1440,40 L1440,120 L0,120 Z" 
            fill="#F8F4EE"
            opacity="0.6"
          />
          <path 
            d="M0,80 C240,100 480,60 720,90 C960,120 1200,70 1440,80 L1440,120 L0,120 Z" 
            fill="#F8F4EE"
          />
        </svg>
      </div>
    </section>
  )
}
