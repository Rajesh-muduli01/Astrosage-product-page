import { Link } from 'react-router-dom'

const ASTROLOGERS = [
  { initials: 'RS', name: 'Pt. Raghav Sharma',  specialty: 'Vedic · Vimshottari', rating: '4.9', reviews: '12.4k', years: 18, price: '₹19', online: true,  color: '#2a1f4a' },
  { initials: 'MK', name: 'Meera Krishnan',      specialty: 'Tarot · Relationships', rating: '4.8', reviews: '9.1k', years: 11, price: '₹24', online: true,  color: '#1a2540' },
  { initials: 'AV', name: 'Acharya Vinod',       specialty: 'Numerology · Vastu',  rating: '5.0', reviews: '20.8k', years: 25, price: '₹32', online: false, color: '#261a3a' },
  { initials: 'SD', name: 'Sunita Desai',        specialty: 'Vedic · Career',       rating: '4.9', reviews: '15.2k', years: 14, price: '₹16', online: true,  color: '#1e2440' },
]

export default function AstrologersSection() {
  return (
    <section className="py-24"
      style={{ background: 'radial-gradient(ellipse 80% 60% at 80% 40%, rgba(15,8,40,0.7) 0%, #04020d 70%)' }}>
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-xs tracking-widest uppercase text-emerald-400 font-semibold">238 astrologers online now</span>
            </div>
            <h2 className="font-serif text-4xl font-semibold text-stellar-white tracking-tight">Speak with a master</h2>
          </div>
          <Link to="/astrologers"
            className="section-label text-sm border-b border-gold-glow/40 pb-0.5 no-underline hover:border-gold-glow transition-colors">
            Browse all 1,400 →
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-4 gap-6">
          {ASTROLOGERS.map(a => (
            <div key={a.name}
              className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col">
              {/* Avatar area */}
              <div className="pt-7 px-6 pb-5 flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center font-serif text-2xl font-semibold text-gold-glow"
                    style={{ background: `radial-gradient(circle at 40% 35%, ${a.color}, #080618)`, border: '1px solid rgba(232,197,90,0.3)' }}>
                    {a.initials}
                  </div>
                  {a.online && (
                    <span className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-cosmos-900" />
                  )}
                </div>
                <h3 className="font-serif text-lg font-semibold text-stellar-white leading-tight mb-1">{a.name}</h3>
                <div className="section-label text-xs mb-2">{a.specialty}</div>
                <div className="text-xs text-stellar-mist">★ {a.rating} · {a.reviews} · {a.years} yrs</div>
              </div>

              {/* Price + CTAs */}
              <div className="px-5 pb-6 mt-auto">
                <div className="text-center text-xs text-stellar-mist mb-3">
                  from <span className="font-semibold text-stellar-white text-base font-serif">{a.price}</span>/min
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 btn-outline-gold text-xs font-semibold py-2.5 rounded-sm tracking-wide">
                    Call
                  </button>
                  <button className="flex-1 btn-gold text-xs font-semibold py-2.5 rounded-sm tracking-wide">
                    Chat
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
