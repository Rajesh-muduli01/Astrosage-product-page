import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Starfield from '../components/Starfield'

const SIGNS = [
  { symbol: '♈', name: 'Aries',       slug: 'aries'       },
  { symbol: '♉', name: 'Taurus',      slug: 'taurus'      },
  { symbol: '♊', name: 'Gemini',      slug: 'gemini'      },
  { symbol: '♋', name: 'Cancer',      slug: 'cancer'      },
  { symbol: '♌', name: 'Leo',         slug: 'leo'         },
  { symbol: '♍', name: 'Virgo',       slug: 'virgo'       },
  { symbol: '♎', name: 'Libra',       slug: 'libra'       },
  { symbol: '♏', name: 'Scorpio',     slug: 'scorpio'     },
  { symbol: '♐', name: 'Sagittarius', slug: 'sagittarius' },
  { symbol: '♑', name: 'Capricorn',   slug: 'capricorn'   },
  { symbol: '♒', name: 'Aquarius',    slug: 'aquarius'    },
  { symbol: '♓', name: 'Pisces',      slug: 'pisces'      },
]

const METRICS = [
  { label: 'Love',   pct: 72, text: 'Favourable' },
  { label: 'Career', pct: 58, text: 'Steady'     },
  { label: 'Health', pct: 85, text: 'Strong'     },
  { label: 'Money',  pct: 40, text: 'Cautious'   },
]

// Static reading data keyed by sign slug (extend when backend is ready)
const SIGN_DATA: Record<string, { name: string; symbol: string; sanskrit: string; dates: string; ruling: string }> = {
  aries:       { name: 'Aries',       symbol: '♈', sanskrit: 'Mesha',   dates: 'Mar 21 – Apr 19', ruling: 'Mars'    },
  taurus:      { name: 'Taurus',      symbol: '♉', sanskrit: 'Vrishabha',dates: 'Apr 20 – May 20', ruling: 'Venus'   },
  gemini:      { name: 'Gemini',      symbol: '♊', sanskrit: 'Mithuna', dates: 'May 21 – Jun 20', ruling: 'Mercury' },
  cancer:      { name: 'Cancer',      symbol: '♋', sanskrit: 'Karka',   dates: 'Jun 21 – Jul 22', ruling: 'Moon'    },
  leo:         { name: 'Leo',         symbol: '♌', sanskrit: 'Simha',   dates: 'Jul 23 – Aug 22', ruling: 'Sun'     },
  virgo:       { name: 'Virgo',       symbol: '♍', sanskrit: 'Kanya',   dates: 'Aug 23 – Sep 22', ruling: 'Mercury' },
  libra:       { name: 'Libra',       symbol: '♎', sanskrit: 'Tula',    dates: 'Sep 23 – Oct 22', ruling: 'Venus'   },
  scorpio:     { name: 'Scorpio',     symbol: '♏', sanskrit: 'Vrishchika',dates:'Oct 23 – Nov 21', ruling: 'Mars'    },
  sagittarius: { name: 'Sagittarius', symbol: '♐', sanskrit: 'Dhanu',   dates: 'Nov 22 – Dec 21', ruling: 'Jupiter' },
  capricorn:   { name: 'Capricorn',   symbol: '♑', sanskrit: 'Makara',  dates: 'Dec 22 – Jan 19', ruling: 'Saturn'  },
  aquarius:    { name: 'Aquarius',    symbol: '♒', sanskrit: 'Kumbha',  dates: 'Jan 20 – Feb 18', ruling: 'Saturn'  },
  pisces:      { name: 'Pisces',      symbol: '♓', sanskrit: 'Meena',   dates: 'Feb 19 – Mar 20', ruling: 'Jupiter' },
}

export default function HoroscopePage() {
  const { sign: signParam } = useParams<{ sign?: string }>()
  const navigate = useNavigate()
  const activeSlug = signParam ?? 'leo'
  const active = SIGN_DATA[activeSlug] ?? SIGN_DATA['leo']

  return (
    <div className="min-h-screen" style={{ background: '#04020d' }}>
      <Navbar />
      <div className="pt-24">
        {/* Sign rail */}
        <section className="relative overflow-hidden py-10"
          style={{ background: 'radial-gradient(ellipse 130% 80% at 60% 0%, #1a0842 0%, #04020d 70%)' }}>
          <Starfield count={60} />
          <div className="relative z-10 max-w-7xl mx-auto px-8">
            <div className="text-xs tracking-widest uppercase text-gold-glow/60 mb-5">Home / Daily Horoscope</div>
            <div className="grid grid-cols-12 border border-white/6 rounded-xl overflow-hidden mb-0">
              {SIGNS.map(s => {
                const isActive = s.slug === activeSlug
                return (
                  <button key={s.name}
                    onClick={() => navigate(`/horoscope/${s.slug}`)}
                    className={`flex flex-col items-center py-4 px-2 border-r border-white/6 last:border-r-0 transition-all ${isActive ? 'bg-violet-800/50' : 'hover:bg-white/4'}`}>
                    <span className={`text-xl mb-1.5 ${isActive ? 'text-gold-glow' : 'text-stellar-silver'}`}>{s.symbol}</span>
                    <span className={`text-xs tracking-widest uppercase font-medium ${isActive ? 'text-gold-glow' : 'text-stellar-mist'}`}>{s.name.slice(0,3)}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        {/* Reading */}
        <section className="max-w-7xl mx-auto px-8 py-14 grid grid-cols-5 gap-12 items-start">
          <div className="col-span-3">
            <div className="flex items-center gap-5 mb-7">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl text-gold-glow"
                style={{ border: '1px solid rgba(232,197,90,0.35)', background: 'radial-gradient(circle, #1a0842, #080618)' }}>{active.symbol}</div>
              <div>
                <h1 className="font-serif text-4xl font-semibold text-stellar-white">
                  {active.name} <span className="italic text-gold-glow/70 text-2xl">{active.sanskrit}</span>
                </h1>
                <p className="text-sm text-stellar-mist mt-1">{active.dates} · Fixed · Ruled by the {active.ruling}</p>
              </div>
            </div>
            {/* Tabs */}
            <div className="flex gap-1 border-b border-white/8 mb-8">
              {['Today', 'Tomorrow', 'Weekly', 'Monthly', '2026'].map((t, i) => (
                <button key={t} className={`px-4 py-3 text-sm tracking-wide transition-colors ${i === 0 ? 'border-b-2 border-gold-glow text-stellar-white font-semibold' : 'text-stellar-mist hover:text-stellar-silver'}`}>{t}</button>
              ))}
            </div>
            <div className="section-label mb-5">Sunday, 28 June 2026</div>
            <blockquote className="font-serif text-2xl text-stellar-white leading-snug font-medium mb-6 italic border-l-2 border-gold-glow/40 pl-5">
              "A door you thought closed is quietly left ajar — walk toward it."
            </blockquote>
            <div className="text-stellar-silver text-base leading-relaxed space-y-4">
              <p>The Moon's transit through your seventh house of partnership softens a tension that has lingered for weeks. Old pride loosens its grip, and a conversation you've been avoiding becomes not only possible but welcome.</p>
              <p>At work, Mercury favours clear, unhurried communication — put the important thing in writing before noon. Financially, resist an impulse dressed up as opportunity.</p>
            </div>
            <div className="flex gap-3 mt-8">
              <a href="/astrologers" className="btn-gold px-6 py-3 rounded-sm text-sm no-underline">Ask an astrologer →</a>
              <button className="btn-outline-gold px-6 py-3 rounded-sm text-sm">Share</button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-span-2 flex flex-col gap-5">
            <div className="glass-card rounded-xl p-6">
              <h3 className="font-serif text-xl font-semibold text-stellar-white mb-5">Today at a glance</h3>
              <div className="flex flex-col gap-4">
                {METRICS.map(m => (
                  <div key={m.label}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-stellar-silver">{m.label}</span>
                      <span className="text-gold-glow font-semibold">{m.text}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/8">
                      <div className="h-full rounded-full bg-gradient-to-r from-gold-dim to-gold-glow transition-all"
                        style={{ width: `${m.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card rounded-xl p-6">
              <h3 className="font-serif text-xl font-semibold text-stellar-white mb-4">Lucky today</h3>
              <div className="grid grid-cols-2 gap-4">
                {[{ icon: '◉', label: 'Colour',    val: 'Gold'     },
                  { icon: '5',  label: 'Number',    val: 'Five'     },
                  { icon: '↗',  label: 'Direction', val: 'East'     },
                  { icon: '☉',  label: 'Time',      val: '3 – 4 PM' }
                ].map(i => (
                  <div key={i.label} className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full flex items-center justify-center text-gold-glow text-xs font-bold"
                      style={{ border: '1px solid rgba(232,197,90,0.25)', background: 'rgba(232,197,90,0.07)' }}>{i.icon}</span>
                    <div>
                      <div className="text-xs text-stellar-mist">{i.label}</div>
                      <div className="text-sm font-semibold text-stellar-white">{i.val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card rounded-xl p-6" style={{ background: 'rgba(30,10,60,0.6)' }}>
              <div className="section-label mb-2">Compatibility</div>
              <h3 className="font-serif text-lg font-semibold text-stellar-white mb-2">Leo &amp; Aquarius today</h3>
              <p className="text-sm text-stellar-mist mb-4">Opposite signs draw close — a magnetic, balancing day.</p>
              <a href="/matchmaking" className="text-sm text-gold-glow border-b border-gold-glow/40 pb-0.5 no-underline hover:border-gold-glow">Check your match →</a>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  )
}
