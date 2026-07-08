import { useParams, Link } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Starfield from '../../components/Starfield'
import { useAstrologer, useAstrologerReviews, useAstrologerAvailability } from './useAstrologers'
import { compactNumber, formatINR } from '../../shared/utils/format'

export default function AstrologerProfilePage() {
  const { id = '1' } = useParams()
  const { data: astrologer, isLoading } = useAstrologer(id)
  const { data: reviews   = [] }        = useAstrologerReviews(id)
  const { data: slots     = [] }        = useAstrologerAvailability(id)

  if (isLoading || !astrologer) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#04020d' }}>
        <Navbar />
        <div className="section-label animate-pulse">Loading astrologer…</div>
      </div>
    )
  }

  const statusColor  = astrologer.status === 'online' ? 'bg-emerald-400' : astrologer.status === 'in_session' ? 'bg-amber-400' : 'bg-stellar-mist/40'
  const statusLabel  = astrologer.status === 'online' ? 'Online' : astrologer.status === 'in_session' ? 'In session' : 'Offline'

  return (
    <div className="min-h-screen" style={{ background: '#04020d' }}>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-24 pb-0 overflow-hidden"
        style={{ background: 'radial-gradient(ellipse 120% 70% at 50% 0%, #140830 0%, #04020d 65%)' }}>
        <Starfield count={50} />
        <div className="relative z-10 max-w-7xl mx-auto px-8 py-14">
          <div className="text-xs tracking-widest uppercase text-gold-glow/60 mb-6">
            <Link to="/astrologers" className="hover:text-gold-glow transition-colors no-underline text-gold-glow/60">Astrologers</Link>
            &nbsp;/&nbsp; {astrologer.name}
          </div>

          <div className="flex items-start gap-10 flex-wrap">
            {/* Avatar */}
            <div className="relative shrink-0">
              <div className="w-32 h-32 rounded-full flex items-center justify-center font-serif text-4xl font-semibold text-gold-glow"
                style={{ background: `radial-gradient(circle at 38% 35%, ${astrologer.avatarColor}, #080618)`, border: '2px solid rgba(232,197,90,0.35)' }}>
                {astrologer.initials}
              </div>
              <span className={`absolute bottom-2 right-2 w-4 h-4 rounded-full ${statusColor} border-2 border-cosmos-900`} />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-64">
              <div className="flex items-center gap-3 flex-wrap mb-2">
                <h1 className="font-serif text-4xl font-semibold text-stellar-white">{astrologer.name}</h1>
                {astrologer.badges.map(b => (
                  <span key={b} className="text-xs font-semibold px-3 py-1 rounded-full border border-gold-glow/40 text-gold-glow">
                    {b}
                  </span>
                ))}
              </div>
              <div className="section-label mb-3">{astrologer.specialties.join(' · ')}</div>
              <div className="flex items-center gap-5 text-sm text-stellar-mist mb-4 flex-wrap">
                <span className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${statusColor}`} />{statusLabel}
                </span>
                <span>★ {astrologer.rating} ({compactNumber(astrologer.reviewCount)} reviews)</span>
                <span>{compactNumber(astrologer.consultationCount)} consultations</span>
                <span>{astrologer.experience} years experience</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-5">
                {astrologer.languages.map(l => (
                  <span key={l} className="text-xs text-stellar-mist px-3 py-1.5 rounded-full"
                    style={{ border: '1px solid rgba(255,255,255,0.1)' }}>{l}</span>
                ))}
              </div>
              <p className="text-stellar-silver text-sm leading-relaxed max-w-lg">{astrologer.bio}</p>
            </div>

            {/* CTA box */}
            <div className="glass-card rounded-2xl p-6 min-w-56 flex flex-col gap-4">
              <div className="text-center">
                <div className="section-label text-xs mb-1">Per minute</div>
                <div className="font-serif text-3xl font-semibold text-stellar-white">{formatINR(astrologer.pricePerMin)}</div>
              </div>
              <button className="btn-gold w-full py-3.5 rounded-sm text-sm font-semibold">
                {astrologer.status === 'online' ? 'Start chat' : 'Request call'}
              </button>
              <button className="btn-outline-gold w-full py-3.5 rounded-sm text-sm font-semibold">
                Schedule call
              </button>
              <p className="text-xs text-stellar-mist/60 text-center">
                First minute free for new users
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-8 py-12 grid grid-cols-3 gap-10 items-start">

        {/* Left: About + Reviews */}
        <div className="col-span-2 flex flex-col gap-8">
          {/* Specialties */}
          <div className="glass-card rounded-xl p-6">
            <h2 className="font-serif text-xl font-semibold text-stellar-white mb-5">Areas of expertise</h2>
            <div className="flex flex-wrap gap-3">
              {astrologer.specialties.map(s => (
                <span key={s} className="text-sm text-stellar-silver px-4 py-2 rounded-lg glass-card">{s}</span>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="glass-card rounded-xl p-6">
            <h2 className="font-serif text-xl font-semibold text-stellar-white mb-5">
              Reviews ({compactNumber(astrologer.reviewCount)})
            </h2>
            {reviews.length === 0 ? (
              <div className="flex flex-col gap-5">
                {/* Placeholder reviews */}
                {[
                  { name: 'Priya M.',  sign: '♋ Cancer',    rating: 5, text: 'Incredibly accurate reading. The career guidance was spot on and things unfolded exactly as predicted.' },
                  { name: 'Rohit S.', sign: '♏ Scorpio',   rating: 5, text: 'Very detailed analysis of my chart. Explained the dashas in a way I could finally understand.' },
                  { name: 'Anita K.', sign: '♓ Pisces',    rating: 4, text: 'Good guidance on marriage timing. Would definitely consult again before any major life decision.' },
                ].map((r, i) => (
                  <div key={i} className="border-b border-white/6 pb-5 last:border-0 last:pb-0">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center font-semibold text-sm text-gold-glow"
                        style={{ background: 'rgba(232,197,90,0.08)', border: '1px solid rgba(232,197,90,0.2)' }}>
                        {r.name[0]}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-stellar-white">{r.name}</div>
                        <div className="text-xs text-stellar-mist">{r.sign}</div>
                      </div>
                      <div className="ml-auto text-gold-glow text-xs">{'★'.repeat(r.rating)}</div>
                    </div>
                    <p className="text-sm text-stellar-silver leading-relaxed">{r.text}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                {reviews.map(r => (
                  <div key={r.id} className="border-b border-white/6 pb-5 last:border-0 last:pb-0">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-semibold text-stellar-white">{r.userName}</span>
                      <span className="text-xs text-stellar-mist">{r.userSign}</span>
                      <span className="ml-auto text-gold-glow text-xs">{'★'.repeat(r.rating)}</span>
                    </div>
                    <p className="text-sm text-stellar-silver leading-relaxed">{r.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Stats + availability */}
        <div className="flex flex-col gap-5">
          {/* Stats */}
          <div className="glass-card rounded-xl p-5">
            <h3 className="font-serif text-lg font-semibold text-stellar-white mb-4">At a glance</h3>
            <div className="flex flex-col gap-3">
              {[
                { label: 'Rating',          value: `${astrologer.rating} / 5.0` },
                { label: 'Reviews',         value: compactNumber(astrologer.reviewCount) },
                { label: 'Consultations',   value: compactNumber(astrologer.consultationCount) },
                { label: 'Experience',      value: `${astrologer.experience} years` },
                { label: 'Rate',            value: `${formatINR(astrologer.pricePerMin)} / min` },
              ].map(s => (
                <div key={s.label} className="flex justify-between text-sm">
                  <span className="text-stellar-mist">{s.label}</span>
                  <span className="font-semibold text-stellar-white">{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming slots (if available) */}
          {slots.length > 0 && (
            <div className="glass-card rounded-xl p-5">
              <h3 className="font-serif text-lg font-semibold text-stellar-white mb-4">Book a slot</h3>
              <div className="flex flex-col gap-2">
                {slots.slice(0, 4).map((s, i) => (
                  <button key={i}
                    disabled={s.isBooked}
                    className={`flex items-center justify-between text-sm px-4 py-3 rounded-lg transition-all ${s.isBooked ? 'opacity-40 cursor-not-allowed glass-card' : 'glass-card glass-card-hover'}`}>
                    <span className="text-stellar-silver">{s.date} · {s.startTime}</span>
                    <span className={s.isBooked ? 'text-stellar-mist/50' : 'text-gold-glow'}>
                      {s.isBooked ? 'Booked' : 'Book'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}
