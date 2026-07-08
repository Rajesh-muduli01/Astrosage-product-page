import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../features/auth/AuthContext'
import { useCartContext } from '../features/shop/CartContext'

const NAV_LINKS = [
  { label: 'Horoscope',   to: '/horoscope'   },
  { label: 'Kundli',      to: '/kundli'       },
  { label: 'Match',       to: '/matchmaking'  },
  { label: 'Astrologers', to: '/astrologers'  },
  { label: 'Panchang',    to: '/panchang'     },
  { label: 'Shop',        to: '/shop'         },
  { label: 'Live',        to: '/live'         },
]

export default function Navbar() {
  const { pathname }          = useLocation()
  const { user, logout }      = useAuth()
  const { count: cartCount }  = useCartContext()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gold-glow/10 backdrop-blur-xl"
      style={{ background: 'rgba(8,6,24,0.82)' }}>
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center gap-8">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 no-underline shrink-0" onClick={() => setMobileOpen(false)}>
          <span className="text-gold-glow text-xl leading-none">✶</span>
          <span className="font-serif font-semibold text-xl tracking-wide text-stellar-white">
            AstroVeda
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-7 ml-2">
          {NAV_LINKS.map(link => (
            <Link key={link.to} to={link.to}
              className={`nav-link ${pathname.startsWith(link.to) ? 'active' : ''}`}>
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop right side */}
        <div className="hidden md:flex ml-auto items-center gap-4">
          <Link to="/#ai"
            className="nav-link flex items-center gap-1.5 !text-gold-glow hover:!text-gold-soft no-underline">
            Ask AI <span className="text-gold-glow">✦</span>
          </Link>

          {/* Cart */}
          <Link to="/shop" className="relative no-underline">
            <span className="text-stellar-mist hover:text-gold-glow transition-colors text-sm">🛍</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-gold-glow text-cosmos-900 text-xs font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center font-semibold text-xs text-gold-glow"
                style={{ background: 'rgba(232,197,90,0.12)', border: '1px solid rgba(232,197,90,0.3)' }}>
                {user.name[0]}
              </div>
              <button onClick={logout}
                className="nav-link !text-stellar-mist/60 hover:!text-red-400 transition-colors text-xs">
                Sign out
              </button>
            </div>
          ) : (
            <>
              <Link to="/login"
                className="btn-outline-gold text-xs tracking-widest uppercase px-5 py-2.5 rounded-sm font-semibold no-underline">
                Sign in
              </Link>
              <Link to="/register"
                className="btn-gold text-xs tracking-widest uppercase px-5 py-2.5 rounded-sm no-underline">
                Get started
              </Link>
            </>
          )}
        </div>

        {/* Mobile: cart + hamburger */}
        <div className="flex md:hidden ml-auto items-center gap-3">
          <Link to="/shop" className="relative no-underline">
            <span className="text-stellar-mist text-sm">🛍</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-gold-glow text-cosmos-900 text-xs font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <button
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen(o => !o)}
            className="flex flex-col justify-center gap-1.5 w-8 h-8 p-1">
            <span className={`block h-px bg-stellar-silver transition-all origin-center ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-px bg-stellar-silver transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-px bg-stellar-silver transition-all origin-center ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/6 px-8 py-6 flex flex-col gap-4"
          style={{ background: 'rgba(8,6,24,0.97)' }}>
          {NAV_LINKS.map(link => (
            <Link key={link.to} to={link.to}
              onClick={() => setMobileOpen(false)}
              className={`nav-link text-base py-1 ${pathname.startsWith(link.to) ? 'active' : ''}`}>
              {link.label}
            </Link>
          ))}
          <div className="border-t border-white/8 pt-4 flex flex-col gap-3">
            {user ? (
              <button onClick={() => { logout(); setMobileOpen(false) }}
                className="nav-link text-left text-red-400/80">
                Sign out
              </button>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileOpen(false)}
                  className="btn-outline-gold text-center text-sm py-3 rounded-sm no-underline">Sign in</Link>
                <Link to="/register" onClick={() => setMobileOpen(false)}
                  className="btn-gold text-center text-sm py-3 rounded-sm no-underline">Get started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
