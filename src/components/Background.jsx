/* Deterministic star field so the layout is stable between renders. */
function seeded(seed) {
  let value = seed
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296
    return value / 4294967296
  }
}

const random = seeded(20261127)

const STARS = Array.from({ length: 38 }, () => ({
  left: `${(random() * 100).toFixed(2)}%`,
  top: `${(random() * 100).toFixed(2)}%`,
  size: 1 + Math.round(random() * 1.6),
  duration: `${(6 + random() * 7).toFixed(2)}s`,
  delay: `${(random() * 9).toFixed(2)}s`,
  opacity: 0.2 + random() * 0.45,
}))

export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #07070B 0%, #08080F 38%, #0A0A12 62%, #07070B 100%)',
        }}
      />

      {/* Ambient orbs */}
      <div
        className="orb absolute rounded-full"
        style={{
          top: '-22vw',
          left: '-14vw',
          width: '62vw',
          height: '62vw',
          filter: 'blur(90px)',
          background:
            'radial-gradient(circle at 50% 50%, rgba(167,139,250,0.40), rgba(167,139,250,0.10) 45%, transparent 72%)',
          animation: 'driftA 30s ease-in-out infinite',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          top: '4vw',
          right: '-18vw',
          width: '52vw',
          height: '52vw',
          filter: 'blur(100px)',
          background:
            'radial-gradient(circle at 50% 50%, rgba(96,165,250,0.32), rgba(96,165,250,0.08) 48%, transparent 72%)',
          animation: 'driftB 38s ease-in-out infinite',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          top: '52%',
          left: '-16vw',
          width: '48vw',
          height: '48vw',
          filter: 'blur(110px)',
          background:
            'radial-gradient(circle at 50% 50%, rgba(192,132,252,0.26), rgba(167,139,250,0.06) 50%, transparent 74%)',
          animation: 'driftC 44s ease-in-out infinite',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          bottom: '-20vw',
          right: '-10vw',
          width: '58vw',
          height: '58vw',
          filter: 'blur(120px)',
          background:
            'radial-gradient(circle at 50% 50%, rgba(96,165,250,0.22), rgba(167,139,250,0.08) 45%, transparent 72%)',
          animation: 'driftA 50s ease-in-out infinite reverse',
        }}
      />

      {/* Faint grid */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.055) 1px, transparent 1px)',
          backgroundSize: '76px 76px',
          maskImage: 'radial-gradient(ellipse 85% 55% at 50% 0%, #000 15%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 55% at 50% 0%, #000 15%, transparent 72%)',
        }}
      />

      {/* Horizon glow */}
      <div
        className="absolute left-1/2 top-0 h-[460px] w-[min(1100px,120vw)] -translate-x-1/2"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(96,165,250,0.16), transparent 68%)',
        }}
      />

      {/* Light points */}
      {STARS.map((star, index) => (
        <span
          key={index}
          className="absolute rounded-full"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            background: 'rgba(245,243,255,0.9)',
            boxShadow: '0 0 6px 1px rgba(167,139,250,0.45)',
            opacity: star.opacity,
            animation: `twinkle ${star.duration} ease-in-out ${star.delay} infinite`,
          }}
        />
      ))}

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 120% 85% at 50% 42%, transparent 42%, rgba(7,7,11,0.72) 100%)',
        }}
      />

      {/* Film grain */}
      <div className="noise absolute inset-0" />
    </div>
  )
}
