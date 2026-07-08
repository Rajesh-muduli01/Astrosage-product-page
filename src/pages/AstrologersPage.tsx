import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Starfield from '../components/Starfield'

const ASTROLOGERS = [
  { initials: 'RS', name: 'Pt. Raghav Sharma',  specialty: 'Vedic · Vimshottari',   rating: '4.9', reviews: '12.4k', years: 18, price: '₹19', online: true,  langs: ['Hindi','English','Career'] },
  { initials: 'MK', name: 'Meera Krishnan',      specialty: 'Tarot · Relationships', rating: '4.8', reviews: '9.1k',  years: 11, price: '₹24', online: true,  langs: ['English','Tamil','Love'] },
  { initials: 'AV', name: 'Acharya Vinod',       specialty: 'Numerology · Vastu',    rating: '5.0', reviews: '20.8k', years: 25, price: null,   online: false, langs: ['Hindi','Vastu'] },
  { initials: 'SD', name: 'Sunita Desai',        specialty: 'Vedic · Career',        rating: '4.9', reviews: '15.2k', years: 14, price: '₹16', online: true,  langs: ['Hindi','Marathi','Finance'] },
  { initials: 'JB', name: 'Jyoti Bhardwaj',      specialty: 'Tarot · KP System',     rating: '4.7', reviews: '6.0k',  years: 9,  price: '₹14', online: true,  langs: ['English','Punjabi'] },
  { initials: 'HN', name: 'Harish Nair',         specialty: 'Vedic · Prashna',       rating: '4.9', reviews: '11.3k', years: 21, price: '₹28', online: true,  langs: ['Malayalam','English','Health'] },
]

export default function AstrologersPage() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const filtered = ASTROLOGERS.filter(a =>
    search.trim() === '' ||
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.specialty.toLowerCase().includes(search.toLowerCase())
  )
  return (
    <div className="min-h-screen" style={{ background: '#04020d' }}>
      <Navbar />
      <div className="pt-24">
        <section className="relative py-14 overflow-hidden"
          style={{ background: 'radial-gradient(ellipse 100% 60% at 50% 0%, #120828 0%, #04020d 70%)' }}>
          <Starfield count={60} />
          <div className="relative z-10 max-w-7xl mx-auto px-8">
            <div className="text-xs tracking-widest uppercase text-gold-glow/60 mb-4">Home / Astrologers</div>
            <div className="flex items-end justify-between gap-8 flex-wrap mb-10">
              <div>
                <h1 className="font-serif text-5xl font-semibold text-stellar-white tracking-tight mb-3">Consult a master astrologer</h1>
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-xs tracking-widest uppercase text-emerald-400 font-semibold">238 online now</span>
                  <span className="text-stellar-mist text-sm">· 1,400+ verified across Vedic, Tarot, Numerology &amp; Vastu</span>
                </div>
              </div>
              <div className="glass-card rounded-lg px-4 py-3 flex items-center gap-3 min-w-72">
                <span className="text-gold-glow">⌕</span>
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search by name or specialty…"
                  className="bg-transparent border-none outline-none text-sm text-stellar-white placeholder:text-stellar-mist/50 flex-1"
                />
                {search && (
                  <button onClick={() => setSearch('')} className="text-stellar-mist hover:text-gold-glow text-xs">✕</button>
                )}
              </div>
            </div>

            {/* Layout */}
            <div className="grid grid-cols-[220px_1fr] gap-8 items-start">
              {/* Filters */}
              <aside className="glass-card rounded-xl p-5 sticky top-28">
                <h2 className="font-serif text-xl font-semibold text-stellar-white mb-5 pb-4 border-b border-white/8">Refine</h2>
                {[
                  { label: 'Expertise', items: [['Vedic','812'],['Tarot','340'],['Numerology','196'],['Vastu','88']] },
                ].map(group => (
                  <div key={group.label} className="mb-5">
                    <div className="section-label text-xs mb-3">{group.label}</div>
                    <div className="flex flex-col gap-3">
                      {group.items.map(([name, count], i) => (
                        <label key={name} className="flex items-center gap-3 text-sm text-stellar-silver cursor-pointer">
                          <span className={`w-4 h-4 rounded flex-shrink-0 flex items-center justify-center ${i === 0 ? 'bg-gold-glow border border-gold-glow' : 'border border-stellar-mist/30'}`}>
                            {i === 0 && <span className="text-cosmos-900 text-xs font-bold">✓</span>}
                          </span>
                          {name}
                          <span className="ml-auto text-stellar-mist/50 text-xs">{count}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="mb-5">
                  <div className="section-label text-xs mb-3">Language</div>
                  <div className="flex flex-wrap gap-2">
                    {['Hindi','English','Tamil','Bengali','Telugu'].map((l,i) => (
                      <span key={l} className={`text-xs px-3 py-1.5 rounded-full cursor-pointer transition-all ${i===0 ? 'bg-gold-dim/30 border border-gold-glow/50 text-gold-glow' : 'border border-white/10 text-stellar-mist hover:border-gold-glow/30'}`}>{l}</span>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Grid */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-sm text-stellar-mist"><strong className="text-stellar-white">{filtered.length}</strong> astrologers</span>
                  <button className="glass-card text-sm text-stellar-silver px-4 py-2 rounded-sm">Sort: Recommended ▾</button>
                </div>
                <div className="grid grid-cols-3 gap-5">
                  {filtered.map(a => (
                    <article key={a.name} onClick={() => navigate(`/astrologers/${a.initials.toLowerCase()}`)} className="glass-card glass-card-hover rounded-xl p-5 flex flex-col cursor-pointer">
                      <div className="flex gap-4 mb-4">
                        <div className="relative shrink-0">
                          <div className="w-14 h-14 rounded-full flex items-center justify-center font-serif text-xl text-gold-glow"
                            style={{ background: 'radial-gradient(circle, #1a0842, #080618)', border: '1px solid rgba(232,197,90,0.3)' }}>{a.initials}</div>
                          {a.online && <span className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-cosmos-900" />}
                        </div>
                        <div>
                          <h3 className="font-serif text-base font-semibold text-stellar-white leading-tight">{a.name}</h3>
                          <div className="section-label text-xs mt-1.5 mb-1">{a.specialty}</div>
                          <div className="text-xs text-stellar-mist">★ {a.rating} · {a.reviews} · {a.years} yrs</div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {a.langs.map(l => (
                          <span key={l} className="text-xs text-stellar-mist/70 px-2.5 py-1 rounded-full" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>{l}</span>
                        ))}
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        {a.price
                          ? <span className="text-xs text-stellar-mist">from <strong className="text-stellar-white text-sm font-serif">{a.price}</strong>/min</span>
                          : <span className="text-xs text-stellar-mist/60">In session</span>}
                        <div className="flex gap-2">
                          {a.price
                            ? <>
                                <button className="btn-outline-gold text-xs font-semibold px-3 py-2 rounded-sm">Call</button>
                                <button className="btn-gold text-xs font-semibold px-4 py-2 rounded-sm">Chat</button>
                              </>
                            : <button className="btn-outline-gold text-xs font-semibold px-4 py-2 rounded-sm">Notify me</button>}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
                {/* Pagination */}
                <div className="flex items-center justify-center gap-2 mt-10">
                  {['‹','1','2','3','…','47','›'].map((p,i) => (
                    <button key={i} className={`w-9 h-9 flex items-center justify-center rounded-sm text-sm transition-all ${p==='1' ? 'btn-gold font-semibold' : 'glass-card text-stellar-mist hover:text-gold-glow'}`}>{p}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  )
}
