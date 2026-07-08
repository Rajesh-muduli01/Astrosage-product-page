import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const MORE_LIVE = [
  { initials: 'MK', name: 'Meera Krishnan',  topic: 'Tarot · love readings', viewers: 540 },
  { initials: 'AV', name: 'Acharya Vinod',   topic: 'Numerology Q&A',        viewers: 312 },
  { initials: 'SD', name: 'Sunita Desai',    topic: 'Career & finance',       viewers: 876 },
  { initials: 'HN', name: 'Harish Nair',     topic: 'Prashna · ask anything', viewers: 204 },
]

export default function LivePage() {
  return (
    <div className="min-h-screen" style={{ background: '#04020d' }}>
      <Navbar />
      <div className="pt-24">
        <section className="max-w-7xl mx-auto px-8 pt-10 pb-4">
          <div className="text-xs tracking-widest uppercase text-gold-glow/60 mb-4">Home / Live</div>
          <div className="flex items-center gap-4 mb-8">
            <h1 className="font-serif text-4xl font-semibold text-stellar-white">Live sessions</h1>
            <span className="flex items-center gap-2 bg-red-600 text-white text-xs tracking-widest uppercase font-bold px-3 py-1.5 rounded-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />32 on air
            </span>
          </div>

          {/* Stage + Chat */}
          <div className="grid grid-cols-[1fr_320px] gap-6 mb-10">
            <div>
              {/* Video stage */}
              <div className="relative rounded-xl overflow-hidden aspect-video flex items-center justify-center"
                style={{ background: 'radial-gradient(120% 120% at 70% 20%, #1a0838, #04020d)' }}>
                <div className="text-center">
                  <div className="text-gold-glow/40 text-4xl mb-3">✦</div>
                  <div className="text-xs tracking-widest uppercase text-stellar-mist/50">Live video stream</div>
                </div>
                <span className="absolute top-4 left-4 flex items-center gap-2 bg-red-600 text-white text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />Live
                </span>
                <span className="absolute top-4 right-4 bg-black/50 text-stellar-white text-xs px-3 py-1.5 rounded-sm">👁 1,248 watching</span>
                <div className="absolute bottom-0 left-0 right-0 h-20" style={{ background: 'linear-gradient(transparent, rgba(4,2,13,0.7))' }} />
              </div>

              {/* Presenter */}
              <div className="flex items-center gap-4 mt-5 flex-wrap">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-serif text-lg text-gold-glow"
                  style={{ background: 'radial-gradient(circle, #1a0842, #080618)', border: '1px solid rgba(232,197,90,0.3)' }}>RS</div>
                <div className="flex-1">
                  <div className="font-serif text-xl font-semibold text-stellar-white">Pt. Raghav Sharma</div>
                  <div className="text-sm text-stellar-mist mt-0.5">Today's transits & what they mean for you · Hindi</div>
                </div>
                <div className="flex gap-3">
                  <button className="btn-gold px-5 py-2.5 rounded-sm text-sm font-semibold">Send a gift ✦</button>
                  <button className="btn-outline-gold px-5 py-2.5 rounded-sm text-sm font-semibold">Follow</button>
                </div>
              </div>
            </div>

            {/* Chat */}
            <div className="glass-card rounded-xl flex flex-col" style={{ height: 460 }}>
              <div className="px-5 py-4 border-b border-white/8 font-serif text-lg font-semibold text-stellar-white">Live chat</div>
              <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3"
                style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(232,197,90,0.1) transparent' }}>
                {[
                  ['Priya M','Pranam guruji 🙏 please talk about Sade Sati'],
                  ['Arjun','What about Jupiter transit for Taurus?'],
                  ['Host','Coming to that in a moment, Arjun 🌟'],
                  ['Sneha R','This is so accurate, thank you!'],
                  ['Kabir','Sent a 🌹 — namaste'],
                  ['Meena','Career question for Leo please 🙏'],
                ].map(([n,m],i) => (
                  <div key={i}>
                    <span className={`text-xs font-semibold mr-2 ${n==='Host' ? 'text-emerald-400' : 'text-gold-glow'}`}>{n}</span>
                    <span className="text-sm text-stellar-silver">{m}</span>
                  </div>
                ))}
              </div>
              <div className="px-3 py-3 border-t border-white/8 flex gap-2">
                <div className="flex-1 h-10 glass-card rounded-full flex items-center px-4 text-sm text-stellar-mist/50">Say something…</div>
                <button className="w-10 h-10 rounded-full btn-gold flex items-center justify-center text-base font-bold shrink-0">↑</button>
              </div>
            </div>
          </div>

          {/* More live */}
          <h2 className="font-serif text-2xl font-semibold text-stellar-white mb-5">More live now</h2>
          <div className="grid grid-cols-4 gap-5 mb-12">
            {MORE_LIVE.map(a => (
              <article key={a.name} className="glass-card glass-card-hover rounded-xl overflow-hidden">
                <div className="aspect-video flex items-center justify-center relative"
                  style={{ background: 'radial-gradient(circle, #1a0838, #04020d)' }}>
                  <span className="text-gold-glow/30 text-xl">✦</span>
                  <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold uppercase px-2 py-0.5 rounded-sm">Live</span>
                  <span className="absolute bottom-2 right-2 bg-black/60 text-stellar-white text-xs px-2 py-0.5 rounded-sm">{a.viewers}</span>
                </div>
                <div className="p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center font-serif text-sm text-gold-glow shrink-0"
                    style={{ background: 'radial-gradient(circle, #1a0842, #080618)', border: '1px solid rgba(232,197,90,0.25)' }}>{a.initials}</div>
                  <div>
                    <div className="font-serif text-sm font-semibold text-stellar-white leading-tight">{a.name}</div>
                    <div className="text-xs text-stellar-mist mt-0.5">{a.topic}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Upcoming */}
        <section className="border-t border-white/6" style={{ background: 'rgba(8,6,24,0.8)' }}>
          <div className="max-w-7xl mx-auto px-8 py-14">
            <h2 className="font-serif text-2xl font-semibold text-stellar-white mb-7">Upcoming this week</h2>
            <div className="flex flex-col">
              {[
                ['Mon · 8:00 PM','Full Moon special — rituals & remedies','with Pt. Raghav Sharma'],
                ['Wed · 6:30 PM','Tarot for the month ahead','with Meera Krishnan'],
                ['Fri · 9:00 PM','Numerology of your name','with Acharya Vinod'],
              ].map(([time,title,sub]) => (
                <div key={title} className="grid grid-cols-[160px_1fr_auto] gap-5 items-center py-5 border-t border-white/6">
                  <span className="text-sm text-gold-glow font-semibold">{time}</span>
                  <div>
                    <div className="font-serif text-lg font-semibold text-stellar-white">{title}</div>
                    <div className="text-sm text-stellar-mist mt-1">{sub}</div>
                  </div>
                  <button className="btn-outline-gold text-xs font-semibold px-5 py-2.5 rounded-sm whitespace-nowrap">Remind me</button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  )
}
