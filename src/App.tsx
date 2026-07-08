import { Routes, Route } from 'react-router-dom'

// Pages
import HomePage        from './pages/HomePage'
import HoroscopePage   from './pages/HoroscopePage'
import AstrologersPage from './pages/AstrologersPage'
import KundliPage      from './pages/KundliPage'
import MatchmakingPage from './pages/MatchmakingPage'
import PanchangPage    from './pages/PanchangPage'
import ShopPage        from './pages/ShopPage'
import LivePage        from './pages/LivePage'

// Auth pages
import LoginPage       from './features/auth/LoginPage'
import RegisterPage    from './features/auth/RegisterPage'

// Astrologer detail
import AstrologerProfilePage from './features/astrologers/AstrologerProfilePage'

// Minimal placeholder for utility pages (Privacy, Support)
import Navbar  from './components/Navbar'
import Footer  from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary'

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="min-h-screen" style={{ background: '#04020d' }}>
      <Navbar />
      <div className="pt-40 max-w-2xl mx-auto px-8 pb-20 text-center">
        <h1 className="font-serif text-4xl font-semibold text-stellar-white mb-4">{title}</h1>
        <p className="text-stellar-mist">This page is coming soon. Check back later.</p>
      </div>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        {/* Main pages */}
        <Route path="/"             element={<HomePage />} />
        <Route path="/horoscope"    element={<HoroscopePage />} />
        <Route path="/horoscope/:sign" element={<HoroscopePage />} />
        <Route path="/astrologers"  element={<AstrologersPage />} />
        <Route path="/astrologers/:id" element={<AstrologerProfilePage />} />
        <Route path="/kundli"       element={<KundliPage />} />
        <Route path="/matchmaking"  element={<MatchmakingPage />} />
        <Route path="/panchang"     element={<PanchangPage />} />
        <Route path="/shop"         element={<ShopPage />} />
        <Route path="/live"         element={<LivePage />} />

        {/* Auth */}
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Utility */}
        <Route path="/privacy" element={<PlaceholderPage title="Privacy Policy" />} />
        <Route path="/support" element={<PlaceholderPage title="Support" />} />
      </Routes>
    </ErrorBoundary>
  )
}

