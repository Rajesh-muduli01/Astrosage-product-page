import { useMemo, memo } from 'react'

interface Star {
  id: number
  x: number
  y: number
  size: number
  delay: number
  duration: number
  opacity: number
}

function generateStars(count: number): Star[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() < 0.7 ? 1 : Math.random() < 0.9 ? 1.5 : 2,
    delay: Math.random() * 6,
    duration: 3 + Math.random() * 4,
    opacity: 0.3 + Math.random() * 0.6,
  }))
}

export default memo(function Starfield({ count = 120 }: { count?: number }) {
  const stars = useMemo(() => generateStars(count), [count])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {stars.map(s => (
        <span
          key={s.id}
          className="star animate-twinkle"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
            opacity: s.opacity,
          }}
        />
      ))}
      {/* Nebula color overlays */}
      <div className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 75% 20%, rgba(80,40,140,0.18) 0%, transparent 70%)',
        }} />
      <div className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 40% 40% at 20% 70%, rgba(30,20,80,0.22) 0%, transparent 60%)',
        }} />
      <div className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 30% 30% at 50% 50%, rgba(232,197,90,0.03) 0%, transparent 70%)',
        }} />
    </div>
  )
})
