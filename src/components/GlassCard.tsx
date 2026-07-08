import type { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  glow?: boolean
  onClick?: () => void
}

export default function GlassCard({ children, className = '', hover = false, glow = false, onClick }: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        glass-card rounded-xl p-6
        ${hover ? 'glass-card-hover cursor-pointer' : ''}
        ${glow ? 'shadow-gold' : 'shadow-card'}
        ${className}
      `}>
      {children}
    </div>
  )
}
