import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const LIMBS = [
  { label: 'Tithi',    val: 'Shukla Tritiya', sub: 'upto 14:21, then Chaturthi' },
  { label: 'Nakshatra',val: 'Pushya',         sub: 'upto 11:46, then Ashlesha' },
  { label: 'Yoga',     val: 'Saubhagya',      sub: 'upto 18:03' },
  { label: 'Karana',   val: 'Gara',           sub: 'upto 14:21' },
]
const TIMES = [
  { label: 'Vara',      val: 'Ravivar' },
  { label: '☉ Sunrise', val: '05:52' },
  { label: '☉ Sunset',  val: '18:41' },
  { label: '☽ Moonrise',val: '08:30' },
]
const CHOG = [
  {name:'Amrit',t:'05:52–07:28',good:true},{name:'Kaal',t:'07:28–09:04',good:false},
  {name:'Shubh',t:'09:04–10:40',good:true},{name:'Rog',t:'10:40–12:16',good:null},
  {name:'Udveg',t:'12:16–13:52',good:null},{name:'Char',t:'13:52–15:28',good:true},
  {name:'Labh',t:'15:28–17:05',good:true},{name:'Amrit',t:'17:05–18:41',good:true},
]

export default function PanchangPage() {
  return (
    <div className="min-h-screen" style={{ background: '#04020d' }}>
      <Navbar />
      <div className="pt-28 max-w-7xl mx-auto px-8 pb-20">
        <div className="text-xs tracking-widest uppercase text-gold-glow/60 mb-4">Home / Panchang</div>
        <div className="flex items-end justify-between flex-wrap gap-5 mb-10">
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-stellar-mist hover:text-gold-glow transition-colors">‹</button>
            <div>
              <h1 className="font-serif text-4xl font-semibold text-stellar-white tracking-tight">Sunday, 28 June 2026</h1>
              <p className="text-sm text-stellar-mist mt-1">Vikram Samvat 2083 · Jyeshtha, Shukla Paksha</p>
            </div>
            <button className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-stellar-mist hover:text-gold-glow transition-colors">›</button>
          </div>
          <div className="flex gap-3">
            <button className="btn-gold px-4 py-2.5 rounded-sm text-sm font-semibold">Today</button>
            <button className="btn-outline-gold px-4 py-2.5 rounded-sm text-sm">Chennai ▾</button>
          </div>
        </div>

        <div className="grid grid-cols-[1.4fr_1fr] gap-7 items-start">
          <div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              {LIMBS.map(l => (
                <div key={l.label} className="glass-card rounded-xl p-5">
                  <div className="section-label text-xs mb-2">{l.label}</div>
                  <div className="font-serif text-xl font-semibold text-stellar-white leading-tight">{l.val}</div>
                  <div className="text-xs text-stellar-mist mt-2">{l.sub}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-4 mb-4">
              {TIMES.map(t => (
                <div key={t.label} className="glass-card rounded-xl p-4">
                  <div className="section-label text-xs mb-2">{t.label}</div>
                  <div className="text-base font-semibold text-stellar-white">{t.val}</div>
                </div>
              ))}
            </div>
            <div className="glass-card rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-white/8">
                <h3 className="font-serif text-lg font-semibold text-stellar-white">Day Choghadiya</h3>
              </div>
              <div className="grid grid-cols-4">
                {CHOG.map((c,i) => (
                  <div key={i} className="p-4 text-center border-r border-b border-white/6 last:border-r-0">
                    <div className={`text-sm font-semibold ${c.good === true ? 'text-emerald-400' : c.good === false ? 'text-red-400' : 'text-amber-400'}`}>{c.name}</div>
                    <div className="text-xs text-stellar-mist mt-1">{c.t}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="flex flex-col gap-5">
            {[
              { label: 'Auspicious', dot: 'bg-emerald-400', items: [['Abhijit Muhurat','11:58 – 12:51'],['Brahma Muhurat','04:16 – 05:04'],['Amrit Kaal','19:20 – 20:54'],['Vijaya Muhurat','14:35 – 15:28']] },
              { label: 'Inauspicious', dot: 'bg-red-400',   items: [['Rahu Kaal','17:05 – 18:41'],['Yamaganda','12:16 – 13:52'],['Gulika Kaal','15:28 – 17:05'],['Dur Muhurat','16:54 – 17:47']] },
            ].map(g => (
              <div key={g.label} className="glass-card rounded-xl p-6">
                <h3 className="font-serif text-xl font-semibold text-stellar-white mb-5 flex items-center gap-2.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${g.dot}`} />{g.label}
                </h3>
                <div className="flex flex-col gap-3">
                  {g.items.map(([n,t]) => (
                    <div key={n} className="flex justify-between text-sm">
                      <span className="text-stellar-silver">{n}</span>
                      <span className="font-semibold text-stellar-white">{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div className="glass-card rounded-xl p-6" style={{ background: 'rgba(30,10,60,0.6)' }}>
              <div className="section-label mb-3">Muhurat finder</div>
              <p className="font-serif text-lg text-stellar-white font-medium leading-snug mb-5">Find the right moment for marriage, griha pravesh or a new venture.</p>
              <button className="btn-gold px-5 py-2.5 rounded-sm text-sm font-semibold">Open finder →</button>
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  )
}
