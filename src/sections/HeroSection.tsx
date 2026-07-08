import { Link } from 'react-router-dom'
import Starfield from '../components/Starfield'
import ZodiacWheel from '../components/ZodiacWheel'

const STATS = [
  { value: '1,400+', label: 'Verified astrologers' },
  { value: '38M',    label: 'Charts cast' },
  { value: '4.9★',   label: 'Avg. rating' },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden pt-24"
      style={{
        background: 'radial-gradient(ellipse 130% 90% at 72% 5%, #1a0842 0%, #0c0621 35%, #04020d 100%)',
      }}>
      <Starfield count={150} />

      {/* Glow orbs */}
      <div className="absolute top-20 right-1/3 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(100,50,200,0.12) 0%, transparent 70%)' }} />
      <div className="absolute bottom-40 left-20 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(232,197,90,0.06) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-8 flex-1 flex items-center">
        <div className="grid grid-cols-2 gap-16 items-center w-full py-16">

          {/* Left copy */}
          <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-8">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-glow/60" />
              <span className="section-label">Vedic astrology, refined</span>
            </div>

            {/* H1 */}
            <h1 className="font-serif font-semibold leading-tight mb-6"
              style={{ fontSize: 'clamp(52px,5vw,80px)', letterSpacing: '-0.5px' }}>
              <span className="text-stellar-white">Read the sky.</span><br />
              <span className="font-serif italic gold-shimmer">Know your path.</span>
            </h1>

            <p className="text-stellar-silver text-lg leading-relaxed max-w-md mb-10">
              Your birth chart, the day's panchang, and a circle of vetted
              astrologers — read with the precision of tradition and the
              clarity of modern craft.
            </p>

            {/* CTAs */}
            <div className="flex items-center gap-4 mb-12">
              <Link to="/kundli"
                className="btn-gold px-8 py-4 rounded-sm text-sm tracking-wide no-underline">
                Generate my free kundli
              </Link>
              <Link to="/horoscope"
                className="btn-outline-gold px-7 py-4 rounded-sm text-sm tracking-wide no-underline">
                Today's reading →
              </Link>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-10">
              {STATS.map((s, i) => (
                <div key={s.label} className="flex items-center gap-10">
                  <div>
                    <div className="font-serif text-3xl font-semibold text-stellar-white">{s.value}</div>
                    <div className="text-xs tracking-widest uppercase text-stellar-mist mt-1">{s.label}</div>
                  </div>
                  {i < STATS.length - 1 && (
                    <div className="w-px h-9 bg-white/10" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Zodiac Wheel */}
          <div className="flex flex-col items-center justify-center relative">
            <ZodiacWheel activeDeg={120} />

            {/* Floating panchang chip */}
            <div className="absolute -right-4 bottom-8 glass-card rounded-xl px-5 py-4 min-w-48 shadow-glass">
              <div className="section-label text-xs mb-2">Today · Panchang</div>
              <div className="font-serif text-xl font-semibold text-stellar-white leading-tight">
                Shukla Tritiya
              </div>
              <div className="text-xs text-stellar-silver mt-1.5">
                Abhijit muhurat · 11:58–12:51
              </div>
            </div>

            {/* Floating sign chip */}
            <div className="absolute -left-4 top-16 glass-card rounded-xl px-4 py-3 shadow-glass">
              <div className="text-xs text-stellar-mist tracking-wide mb-1">Your sign</div>
              <div className="text-3xl text-gold-glow leading-none">♌</div>
              <div className="section-label text-xs mt-1">Leo · Simha</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(transparent, #04020d)' }} />
    </section>
  )
}
