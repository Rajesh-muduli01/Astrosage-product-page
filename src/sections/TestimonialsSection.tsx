const TESTIMONIALS = [
  {
    quote: "The kundli reading was astonishingly accurate. I've consulted many astrologers, but the depth here is unmatched.",
    name: 'Priya Menon',
    sign: '♋ Cancer',
    stars: 5,
  },
  {
    quote: "AstroVeda AI answered my career question at 2 AM when I needed clarity most. It felt like it truly knew my chart.",
    name: 'Rahul Sharma',
    sign: '♐ Sagittarius',
    stars: 5,
  },
  {
    quote: "The matchmaking report saved us from a dosha we didn't know existed. The remedy worked beautifully.",
    name: 'Ananya & Rohan',
    sign: '♎ Libra · ♑ Capricorn',
    stars: 5,
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #04020d 0%, #080618 50%, #04020d 100%)' }}>
      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(232,197,90,0.1), transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(232,197,90,0.1), transparent)' }} />

      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-14">
          <div className="section-label mb-4">What our members say</div>
          <h2 className="font-serif text-4xl font-semibold text-stellar-white">Trusted by millions</h2>
        </div>

        <div className="grid grid-cols-3 gap-7">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="glass-card rounded-2xl p-7 flex flex-col gap-5">
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.stars }, (_, j) => (
                  <span key={j} className="text-gold-glow text-sm">★</span>
                ))}
              </div>
              {/* Quote */}
              <p className="font-serif text-lg text-stellar-silver leading-relaxed italic flex-1">
                "{t.quote}"
              </p>
              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-white/6">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-gold-glow/70 text-sm font-semibold font-serif"
                  style={{ background: 'rgba(232,197,90,0.08)', border: '1px solid rgba(232,197,90,0.2)' }}>
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold text-stellar-white">{t.name}</div>
                  <div className="text-xs text-stellar-mist">{t.sign}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust strip */}
        <div className="mt-16 grid grid-cols-4 gap-6">
          {[
            { icon: '✦', title: '38M+ charts cast',       desc: 'Largest Vedic chart database' },
            { icon: '✦', title: '1,400+ verified experts', desc: 'Background-checked astrologers' },
            { icon: '✦', title: '4.9 avg. rating',         desc: 'Across 2M+ consultations' },
            { icon: '✦', title: '24/7 AI + human support', desc: 'Always someone to guide you' },
          ].map(item => (
            <div key={item.title} className="glass-card rounded-xl p-5 flex items-center gap-4">
              <span className="text-gold-glow text-lg shrink-0">{item.icon}</span>
              <div>
                <div className="font-semibold text-stellar-white text-sm">{item.title}</div>
                <div className="text-xs text-stellar-mist mt-0.5">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
