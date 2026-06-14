import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-20 bg-foreground text-background overflow-hidden">
      {/* Subtle gradient overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, rgba(184, 122, 99, 0.15) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center">
          {/* Brand */}
          <Link href="#inicio" className="inline-block mb-4 group">
            <h3 className="font-serif text-3xl text-background transition-colors duration-300 group-hover:text-primary">
              Sendero de Luz
            </h3>
          </Link>
          <p className="text-sm text-background/60 mb-1 tracking-wide">
            Espacio de bienestar y transformación personal
          </p>
          <p className="text-sm text-background/60 mb-10">
            Florencia Méndez
          </p>

          {/* Decorative line */}
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent mx-auto mb-10" />

          {/* Navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-8 mb-12">
            {[
              { href: "#inicio", label: "Inicio" },
              { href: "#sobre-florencia", label: "Sobre Florencia" },
              { href: "#terapias", label: "Terapias" },
              { href: "#experiencias", label: "Experiencias" },
              { href: "#contacto", label: "Contacto" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-background/60 hover:text-primary transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Copyright */}
<p className="text-xs text-background/40">
  © {currentYear} Sendero de Luz. Todos los derechos reservados.
</p>

<p className="text-xs text-background/40 mt-2">
  Diseño y desarrollo web por{" "}
  <a
    href="https://jmcreative.com.ar/"
    target="_blank"
    rel="noopener noreferrer"
    className="underline hover:text-background/70 transition-colors"
  >
    JM Creative
  </a>
</p>
        </div>
      </div>
    </footer>
  )
}
