import { Link } from 'react-router-dom'

const TOOLS = [
  {
    to: '/kundli',
    label: 'Free birth chart',
    title: 'Kundli',
    desc: 'Cast your D-1 lagna chart with full dasha periods, planetary positions and dosha analysis.',
    cta: 'Cast my chart →',
    icon: (
      <div className="relative w-20 h-20 flex items-center justify-content-center">
        {/* North Indian chart glyph */}
        <div className="w-16 h-16 border border-gold-glow/40 relative flex items-center justify-center">
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to bottom right, transparent calc(50% - 0.5px), rgba(232,197,90,0.3) calc(50% - 0.5px), rgba(232,197,90,0.3) calc(50% + 0.5px), transparent calc(50% + 0.5px))',
          }} />
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to bottom left, transparent calc(50% - 0.5px), rgba(232,197,90,0.3) calc(50% - 0.5px), rgba(232,197,90,0.3) calc(50% + 0.5px), transparent calc(50% + 0.5px))',
          }} />
          <span className="relative z-10 text-xs tracking-widest uppercase text-gold-glow/70 font-bold">D-1</span>
        </div>
      </div>
    ),
  },
  {
    to: '/matchmaking',
    label: 'Guna milan · 36 points',
    title: 'Matchmaking',
    desc: 'Compare two charts across the eight kootas for marriage compatibility and remedies.',
    cta: 'Check a match →',
    icon: (
      <div className="flex items-center gap-0">
        <div className="w-12 h-12 rounded-full border border-gold-glow/40 flex items-center justify-center text-gold-glow/80 text-xl">♀</div>
        <div className="w-9 h-9 rounded-full bg-gold-dim/60 border border-gold-glow/30 flex items-center justify-center font-serif text-base font-bold text-gold-glow z-10 -mx-2 shadow-gold-sm">28</div>
        <div className="w-12 h-12 rounded-full border border-gold-glow/40 flex items-center justify-center text-gold-glow/80 text-xl">♂</div>
      </div>
    ),
  },
  {
    to: '/panchang',
    label: 'Daily almanac',
    title: 'Panchang',
    desc: 'Tithi, nakshatra and the day\'s auspicious muhurats — to time what matters.',
    cta: 'See today →',
    icon: (
      <div className="w-16 h-16 rounded-full border border-gold-glow/40 relative flex items-center justify-center"
        style={{ background: 'repeating-conic-gradient(rgba(232,197,90,0.15) 0 1deg, transparent 1deg 30deg)' }}>
        <div className="absolute inset-2 rounded-full" style={{ background: '#080618' }} />
        <span className="relative text-gold-glow text-2xl">☉</span>
      </div>
    ),
  },
]

export default function ToolsSection() {
  return (
    <section className="py-20 relative" style={{ background: '#04020d' }}>
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-3 gap-7">
          {TOOLS.map(tool => (
            <Link key={tool.to} to={tool.to}
              className="no-underline glass-card glass-card-hover rounded-xl overflow-hidden flex flex-col group">
              {/* Visual header */}
              <div className="h-44 flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, rgba(30,15,60,0.8) 0%, rgba(12,6,33,0.9) 100%)', borderBottom: '1px solid rgba(232,197,90,0.1)' }}>
                {tool.icon}
              </div>
              {/* Content */}
              <div className="p-7 flex flex-col flex-1">
                <div className="section-label text-xs mb-3">{tool.label}</div>
                <h3 className="font-serif text-3xl font-semibold text-stellar-white mb-3">{tool.title}</h3>
                <p className="text-stellar-mist text-sm leading-relaxed mb-6">{tool.desc}</p>
                <span className="mt-auto text-sm font-bold text-stellar-white/80 group-hover:text-gold-glow transition-colors border-b border-gold-glow/30 group-hover:border-gold-glow pb-0.5 self-start">
                  {tool.cta}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
