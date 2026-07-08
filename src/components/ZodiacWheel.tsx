import { useState, memo } from 'react'

const SIGNS = [
  { symbol: '♈', name: 'Aries',       deg: 0   },
  { symbol: '♉', name: 'Taurus',      deg: 30  },
  { symbol: '♊', name: 'Gemini',      deg: 60  },
  { symbol: '♋', name: 'Cancer',      deg: 90  },
  { symbol: '♌', name: 'Leo',         deg: 120 },
  { symbol: '♍', name: 'Virgo',       deg: 150 },
  { symbol: '♎', name: 'Libra',       deg: 180 },
  { symbol: '♏', name: 'Scorpio',     deg: 210 },
  { symbol: '♐', name: 'Sagittarius', deg: 240 },
  { symbol: '♑', name: 'Capricorn',   deg: 270 },
  { symbol: '♒', name: 'Aquarius',    deg: 300 },
  { symbol: '♓', name: 'Pisces',      deg: 330 },
]

const R_OUTER  = 160
const R_SIGN   = 130
const R_LABEL  = 105
const R_INNER  = 80
const CX = 190
const CY = 190
const SIZE = 380

function polarToXY(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

export default memo(function ZodiacWheel({ activeDeg = 120 }: { activeDeg?: number }) {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <div className="relative flex items-center justify-center animate-float" style={{ width: SIZE, height: SIZE }}>
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="overflow-visible">
        <defs>
          <radialGradient id="wheelCenter" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#1a1040" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#080618" stopOpacity="0.7" />
          </radialGradient>
          <radialGradient id="outerRing" cx="50%" cy="50%" r="50%">
            <stop offset="60%"  stopColor="transparent" />
            <stop offset="100%" stopColor="rgba(232,197,90,0.06)" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="goldGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Outer decorative ring */}
        <circle cx={CX} cy={CY} r={R_OUTER + 14} fill="none"
          stroke="rgba(232,197,90,0.08)" strokeWidth="1" />
        <circle cx={CX} cy={CY} r={R_OUTER + 22} fill="none"
          stroke="rgba(232,197,90,0.04)" strokeWidth="1" />

        {/* Tick marks */}
        {Array.from({ length: 72 }, (_, i) => {
          const a = i * 5
          const isMajor = i % 6 === 0
          const p1 = polarToXY(CX, CY, R_OUTER + 10, a)
          const p2 = polarToXY(CX, CY, R_OUTER + (isMajor ? 18 : 14), a)
          return (
            <line key={i} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
              stroke={isMajor ? 'rgba(232,197,90,0.35)' : 'rgba(232,197,90,0.12)'}
              strokeWidth={isMajor ? 1.5 : 0.75} />
          )
        })}

        {/* Outer wheel ring fill */}
        <circle cx={CX} cy={CY} r={R_OUTER} fill="url(#outerRing)"
          stroke="rgba(232,197,90,0.22)" strokeWidth="1.5" />

        {/* Dividing lines between signs */}
        {SIGNS.map(s => {
          const p1 = polarToXY(CX, CY, R_INNER + 4, s.deg)
          const p2 = polarToXY(CX, CY, R_OUTER, s.deg)
          return (
            <line key={s.name} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
              stroke="rgba(232,197,90,0.12)" strokeWidth="0.75" />
          )
        })}

        {/* Inner ring */}
        <circle cx={CX} cy={CY} r={R_INNER} fill="none"
          stroke="rgba(232,197,90,0.18)" strokeWidth="1" />

        {/* Center fill */}
        <circle cx={CX} cy={CY} r={R_INNER - 2} fill="url(#wheelCenter)" />

        {/* Rotating constellation ring (decorative dashes) */}
        <circle cx={CX} cy={CY} r={R_INNER - 18} fill="none"
          stroke="rgba(232,197,90,0.1)" strokeWidth="1"
          strokeDasharray="4 8" />

        {/* Signs */}
        {SIGNS.map((s, i) => {
          const midDeg = s.deg + 15
          const sp   = polarToXY(CX, CY, R_SIGN, midDeg)
          const lp   = polarToXY(CX, CY, R_LABEL, midDeg)
          const isActive  = Math.abs(s.deg - activeDeg) < 1
          const isHovered = hovered === i

          return (
            <g key={s.name}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}>
              {/* Segment highlight on hover/active */}
              {(isActive || isHovered) && (
                <path
                  d={describeArc(CX, CY, R_INNER + 2, R_OUTER - 2, s.deg, s.deg + 30)}
                  fill="rgba(232,197,90,0.07)"
                  stroke="rgba(232,197,90,0.25)"
                  strokeWidth="1"
                />
              )}
              {/* Glyph */}
              <text x={sp.x} y={sp.y + 6} textAnchor="middle"
                fontSize={isActive || isHovered ? 18 : 15}
                fill={isActive || isHovered ? '#e8c55a' : '#c4bcd8'}
                filter={isActive ? 'url(#goldGlow)' : undefined}
                style={{ transition: 'all 0.2s ease', userSelect: 'none' }}>
                {s.symbol}
              </text>
              {/* Label */}
              <text x={lp.x} y={lp.y + 4} textAnchor="middle"
                fontSize="7.5" letterSpacing="0.08em"
                fill={isActive || isHovered ? '#e8c55a' : 'rgba(196,188,216,0.6)'}
                style={{ textTransform: 'uppercase', fontFamily: 'Hanken Grotesk', userSelect: 'none' }}>
                {s.name.slice(0, 3).toUpperCase()}
              </text>
            </g>
          )
        })}

        {/* Center orb */}
        <circle cx={CX} cy={CY} r={28} fill="none"
          stroke="rgba(232,197,90,0.3)" strokeWidth="1.5" />
        <circle cx={CX} cy={CY} r={24}
          fill="radial-gradient(circle, #1a1040, #080618)"
          stroke="rgba(232,197,90,0.15)" strokeWidth="1" />

        {/* Center active sign */}
        {SIGNS.filter(s => Math.abs(s.deg - activeDeg) < 1).map(s => (
          <g key="active-center">
            <text x={CX} y={CY + 3} textAnchor="middle" fontSize="22"
              fill="#e8c55a" filter="url(#goldGlow)" style={{ userSelect: 'none' }}>
              {s.symbol}
            </text>
          </g>
        ))}

        {/* Floating dot accents */}
        {[45, 135, 225, 315].map(deg => {
          const p = polarToXY(CX, CY, R_OUTER + 20, deg)
          return (
            <circle key={deg} cx={p.x} cy={p.y} r="3"
              fill="#e8c55a" opacity="0.6" filter="url(#glow)" />
          )
        })}
      </svg>
    </div>
  )
})

function describeArc(cx: number, cy: number, r1: number, r2: number, startDeg: number, endDeg: number): string {
  const start1 = polarToXY(cx, cy, r1, startDeg)
  const end1   = polarToXY(cx, cy, r1, endDeg)
  const start2 = polarToXY(cx, cy, r2, startDeg)
  const end2   = polarToXY(cx, cy, r2, endDeg)
  const largeArc = endDeg - startDeg > 180 ? 1 : 0
  return [
    `M ${start1.x} ${start1.y}`,
    `A ${r1} ${r1} 0 ${largeArc} 1 ${end1.x} ${end1.y}`,
    `L ${end2.x} ${end2.y}`,
    `A ${r2} ${r2} 0 ${largeArc} 0 ${start2.x} ${start2.y}`,
    'Z',
  ].join(' ')
}
