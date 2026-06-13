export function OrganicShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large radial gradient glow - top right */}
      <div 
        className="absolute -top-40 -right-40 w-[800px] h-[800px] rounded-full animate-glow"
        style={{
          background: 'radial-gradient(circle, rgba(184, 122, 99, 0.25) 0%, rgba(220, 199, 167, 0.15) 40%, transparent 70%)',
        }}
      />

      {/* Layered organic blob - center left */}
      <div 
        className="absolute top-1/4 -left-20 w-[500px] h-[500px] animate-float-slow"
        style={{
          background: 'radial-gradient(ellipse at 30% 30%, rgba(220, 199, 167, 0.4) 0%, rgba(233, 221, 208, 0.2) 50%, transparent 70%)',
          borderRadius: '60% 40% 50% 50% / 40% 50% 50% 60%',
        }}
      />

      {/* Champagne accent glow */}
      <div 
        className="absolute bottom-20 right-1/4 w-[400px] h-[400px] animate-pulse-soft"
        style={{
          background: 'radial-gradient(circle, rgba(220, 199, 167, 0.35) 0%, transparent 60%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Terracotta warm glow - bottom left */}
      <div 
        className="absolute -bottom-32 -left-20 w-[600px] h-[600px] animate-float animation-delay-400"
        style={{
          background: 'radial-gradient(ellipse at 70% 70%, rgba(184, 122, 99, 0.2) 0%, rgba(233, 221, 208, 0.1) 40%, transparent 70%)',
          borderRadius: '50% 60% 40% 60% / 60% 40% 60% 40%',
        }}
      />

      {/* Subtle floating orb */}
      <div 
        className="absolute top-1/3 right-1/3 w-[200px] h-[200px] animate-float animation-delay-200"
        style={{
          background: 'radial-gradient(circle, rgba(184, 122, 99, 0.15) 0%, transparent 70%)',
          filter: 'blur(30px)',
        }}
      />

      {/* Decorative SVG lines */}
      <svg
        className="absolute top-20 left-10 w-[150px] h-[300px] opacity-[0.08]"
        viewBox="0 0 150 300"
        fill="none"
      >
        <path
          d="M75 0C75 150 120 200 75 300"
          stroke="#2F2A26"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M50 50C50 180 100 220 50 280"
          stroke="#B87A63"
          strokeWidth="0.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Right side decorative arc */}
      <svg
        className="absolute bottom-1/4 right-10 w-[100px] h-[200px] opacity-[0.06]"
        viewBox="0 0 100 200"
        fill="none"
      >
        <path
          d="M80 0Q0 100 80 200"
          stroke="#2F2A26"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
