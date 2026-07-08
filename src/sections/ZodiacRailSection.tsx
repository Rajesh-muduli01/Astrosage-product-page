import { Link } from 'react-router-dom'
import { useState } from 'react'

const SIGNS = [
  { symbol: '♈', name: 'Aries',       slug: 'aries' },
  { symbol: '♉', name: 'Taurus',      slug: 'taurus' },
  { symbol: '♊', name: 'Gemini',      slug: 'gemini' },
  { symbol: '♋', name: 'Cancer',      slug: 'cancer' },
  { symbol: '♌', name: 'Leo',         slug: 'leo' },
  { symbol: '♍', name: 'Virgo',       slug: 'virgo' },
  { symbol: '♎', name: 'Libra',       slug: 'libra' },
  { symbol: '♏', name: 'Scorpio',     slug: 'scorpio' },
  { symbol: '♐', name: 'Sagittarius', slug: 'sagittarius' },
  { symbol: '♑', name: 'Capricorn',   slug: 'capricorn' },
  { symbol: '♒', name: 'Aquarius',    slug: 'aquarius' },
  { symbol: '♓', name: 'Pisces',      slug: 'pisces' },
]

export default function ZodiacRailSection() {
  const [active, setActive] = useState('leo')

  return (
    <section className="relative py-16" style={{ background: '#04020d' }}>
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-serif text-3xl font-semibold text-stellar-white tracking-tight">
            Choose your sign for today's reading
          </h2>
          <Link to="/horoscope"
            className="section-label text-sm border-b border-gold-glow/40 pb-0.5 no-underline hover:border-gold-glow transition-colors">
            All horoscopes →
          </Link>
        </div>

        {/* Rail grid */}
        <div className="grid grid-cols-12 border border-white/6 rounded-xl overflow-hidden">
          {SIGNS.map((s, i) => {
            const isActive = s.slug === active
            return (
              <button
                key={s.slug}
                onClick={() => setActive(s.slug)}
                className={`
                  flex flex-col items-center justify-center py-5 px-2
                  border-r border-white/6 last:border-r-0
                  transition-all duration-200 group
                  ${isActive
                    ? 'bg-gradient-to-b from-violet-800/60 to-cosmos-900/80'
                    : 'hover:bg-white/4'}
                `}>
                <span className={`text-2xl mb-2 transition-colors ${isActive ? 'text-gold-glow' : 'text-stellar-silver group-hover:text-stellar-white'}`}
                  style={{ fontVariantEmoji: 'text' }}>
                  {s.symbol}
                </span>
                <span className={`text-xs tracking-widest uppercase font-medium transition-colors ${isActive ? 'text-gold-glow' : 'text-stellar-mist group-hover:text-stellar-silver'}`}>
                  {s.name.slice(0, 3)}
                </span>
                {isActive && (
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-gold-glow" />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
