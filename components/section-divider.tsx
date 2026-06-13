"use client"

interface SectionDividerProps {
  variant?: "wave" | "curve" | "flow" | "arc"
  flip?: boolean
  className?: string
  fromColor?: string
  toColor?: string
}

export function SectionDivider({ 
  variant = "wave", 
  flip = false, 
  className = "",
  fromColor = "#F8F4EE",
  toColor = "#E9DDD0"
}: SectionDividerProps) {
  const transforms = flip ? "rotate(180deg)" : ""
  
  const paths = {
    wave: (
      <svg 
        viewBox="0 0 1440 120" 
        fill="none" 
        preserveAspectRatio="none"
        className={`w-full h-20 md:h-28 lg:h-32 ${className}`}
        style={{ transform: transforms }}
      >
        <defs>
          <linearGradient id={`wave-gradient-${flip}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={fromColor} />
            <stop offset="100%" stopColor={toColor} />
          </linearGradient>
        </defs>
        <path 
          d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z" 
          fill={`url(#wave-gradient-${flip})`}
        />
        <path 
          d="M0,80 C360,40 720,100 1080,60 C1260,40 1380,70 1440,80 L1440,120 L0,120 Z" 
          fill={toColor}
          opacity="0.5"
        />
      </svg>
    ),
    curve: (
      <svg 
        viewBox="0 0 1440 100" 
        fill="none" 
        preserveAspectRatio="none"
        className={`w-full h-16 md:h-24 lg:h-28 ${className}`}
        style={{ transform: transforms }}
      >
        <defs>
          <linearGradient id={`curve-gradient-${flip}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={fromColor} />
            <stop offset="100%" stopColor={toColor} />
          </linearGradient>
        </defs>
        <path 
          d="M0,0 Q720,100 1440,0 L1440,100 L0,100 Z" 
          fill={`url(#curve-gradient-${flip})`}
        />
      </svg>
    ),
    flow: (
      <svg 
        viewBox="0 0 1440 140" 
        fill="none" 
        preserveAspectRatio="none"
        className={`w-full h-24 md:h-32 lg:h-40 ${className}`}
        style={{ transform: transforms }}
      >
        <defs>
          <linearGradient id={`flow-gradient-${flip}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={fromColor} />
            <stop offset="100%" stopColor={toColor} />
          </linearGradient>
        </defs>
        <path 
          d="M0,40 C180,80 360,20 540,60 C720,100 900,40 1080,80 C1260,120 1380,60 1440,40 L1440,140 L0,140 Z" 
          fill={`url(#flow-gradient-${flip})`}
        />
        <ellipse cx="200" cy="100" rx="150" ry="40" fill={toColor} opacity="0.3" />
        <ellipse cx="900" cy="90" rx="200" ry="50" fill={toColor} opacity="0.2" />
        <ellipse cx="1300" cy="110" rx="120" ry="30" fill={toColor} opacity="0.25" />
      </svg>
    ),
    arc: (
      <svg 
        viewBox="0 0 1440 80" 
        fill="none" 
        preserveAspectRatio="none"
        className={`w-full h-12 md:h-16 lg:h-20 ${className}`}
        style={{ transform: transforms }}
      >
        <defs>
          <linearGradient id={`arc-gradient-${flip}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={fromColor} />
            <stop offset="100%" stopColor={toColor} />
          </linearGradient>
        </defs>
        <path 
          d="M0,80 C480,0 960,0 1440,80 L1440,80 L0,80 Z" 
          fill={`url(#arc-gradient-${flip})`}
        />
      </svg>
    ),
  }

  return (
    <div className="relative w-full overflow-hidden -my-px">
      {paths[variant]}
    </div>
  )
}

export function OrganicOverlap({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/* Top overlapping shape */}
      <div className="absolute -top-16 left-0 right-0 h-32 pointer-events-none overflow-hidden">
        <div 
          className="absolute inset-x-0 bottom-0 h-full"
          style={{
            background: 'radial-gradient(ellipse 80% 100% at 50% 100%, rgba(233, 221, 208, 0.8) 0%, transparent 70%)',
          }}
        />
      </div>
      {children}
    </div>
  )
}
