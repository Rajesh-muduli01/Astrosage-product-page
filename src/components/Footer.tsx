import { Link } from 'react-router-dom'

const LINKS = [
  { label: 'Home',        to: '/' },
  { label: 'Horoscope',   to: '/horoscope' },
  { label: 'Kundli',      to: '/kundli' },
  { label: 'Astrologers', to: '/astrologers' },
  { label: 'Shop',        to: '/shop' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/5" style={{ background: '#04020d' }}>
      <div className="max-w-7xl mx-auto px-8 py-10 flex items-center justify-between flex-wrap gap-6">
        <Link to="/" className="flex items-center gap-2 no-underline">
          <span className="text-gold-glow">✶</span>
          <span className="font-serif text-lg font-semibold text-stellar-white">AstroVeda</span>
        </Link>
        <div className="flex gap-6 flex-wrap">
          {LINKS.map(l => (
            <Link key={l.to} to={l.to}
              className="text-xs tracking-widest uppercase text-stellar-mist hover:text-gold-glow transition-colors">
              {l.label}
            </Link>
          ))}
          <Link to="/privacy"
            className="text-xs tracking-widest uppercase text-stellar-mist hover:text-gold-glow transition-colors no-underline">Privacy</Link>
          <Link to="/support"
            className="text-xs tracking-widest uppercase text-stellar-mist hover:text-gold-glow transition-colors no-underline">Support</Link>
        </div>
        <p className="text-xs text-stellar-mist/50">© 2026 AstroVeda. All rights reserved.</p>
      </div>
    </footer>
  )
}
