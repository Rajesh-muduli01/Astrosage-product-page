import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from './AuthContext'
import Starfield from '../../components/Starfield'

type Tab = 'email' | 'phone'

export default function LoginPage() {
  const [tab, setTab]           = useState<Tab>('email')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone]       = useState('')
  const [otp, setOtp]           = useState('')
  const [otpSent, setOtpSent]   = useState(false)
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  const { login, loginPhone } = useAuth()
  const navigate = useNavigate()

  async function handleEmailLogin(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate('/')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function handleSendOtp() {
    setError('')
    setLoading(true)
    try {
      // Mock: in production calls ENDPOINTS.auth.otpSend
      await new Promise(r => setTimeout(r, 800))
      setOtpSent(true)
    } catch {
      setError('Failed to send OTP. Check your number.')
    } finally {
      setLoading(false)
    }
  }

  async function handlePhoneLogin(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await loginPhone(phone, otp)
      navigate('/')
    } catch {
      setError('Invalid OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative"
      style={{ background: 'radial-gradient(ellipse 130% 90% at 60% 10%, #1a0842 0%, #04020d 70%)' }}>
      <Starfield count={80} />

      <div className="relative z-10 w-full max-w-md px-6">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2.5 no-underline">
            <span className="text-gold-glow text-2xl">✶</span>
            <span className="font-serif text-2xl font-semibold text-stellar-white">AstroVeda</span>
          </Link>
          <p className="text-stellar-mist text-sm mt-2">Sign in to read your stars</p>
        </div>

        <div className="glass-card rounded-2xl p-8">
          {/* Tabs */}
          <div className="flex rounded-lg overflow-hidden border border-white/10 mb-7">
            {(['email', 'phone'] as Tab[]).map(t => (
              <button key={t} onClick={() => setTab(t)}
                className={`flex-1 py-2.5 text-sm font-medium transition-all ${tab === t ? 'btn-gold' : 'text-stellar-mist hover:text-stellar-white'}`}>
                {t === 'email' ? 'Email' : 'Phone / OTP'}
              </button>
            ))}
          </div>

          {/* Email form */}
          {tab === 'email' && (
            <form onSubmit={handleEmailLogin} className="flex flex-col gap-4">
              <div>
                <label className="section-label text-xs block mb-2">Email</label>
                <input value={email} onChange={e => setEmail(e.target.value)}
                  type="email" required placeholder="you@example.com"
                  className="w-full h-11 glass-card rounded-md px-4 text-sm text-stellar-white placeholder:text-stellar-mist/40 outline-none focus:border-gold-glow/50 transition-colors" />
              </div>
              <div>
                <label className="section-label text-xs block mb-2">Password</label>
                <input value={password} onChange={e => setPassword(e.target.value)}
                  type="password" required placeholder="••••••••"
                  className="w-full h-11 glass-card rounded-md px-4 text-sm text-stellar-white placeholder:text-stellar-mist/40 outline-none focus:border-gold-glow/50 transition-colors" />
              </div>
              {error && <p className="text-red-400 text-xs">{error}</p>}
              <button type="submit" disabled={loading}
                className="btn-gold w-full py-3.5 rounded-sm text-sm font-semibold mt-2 disabled:opacity-60">
                {loading ? 'Signing in…' : 'Sign in'}
              </button>
            </form>
          )}

          {/* Phone / OTP form */}
          {tab === 'phone' && (
            <form onSubmit={handlePhoneLogin} className="flex flex-col gap-4">
              <div>
                <label className="section-label text-xs block mb-2">Mobile number</label>
                <div className="flex gap-2">
                  <input value={phone} onChange={e => setPhone(e.target.value)}
                    type="tel" required placeholder="+91 98765 43210"
                    className="flex-1 h-11 glass-card rounded-md px-4 text-sm text-stellar-white placeholder:text-stellar-mist/40 outline-none" />
                  <button type="button" onClick={handleSendOtp} disabled={loading || otpSent}
                    className="btn-outline-gold px-4 rounded-sm text-sm font-semibold whitespace-nowrap disabled:opacity-50">
                    {otpSent ? 'Sent ✓' : 'Send OTP'}
                  </button>
                </div>
              </div>
              {otpSent && (
                <div>
                  <label className="section-label text-xs block mb-2">Enter OTP</label>
                  <input value={otp} onChange={e => setOtp(e.target.value)}
                    type="text" maxLength={6} placeholder="6-digit code"
                    className="w-full h-11 glass-card rounded-md px-4 text-sm text-stellar-white placeholder:text-stellar-mist/40 outline-none tracking-widest" />
                </div>
              )}
              {error && <p className="text-red-400 text-xs">{error}</p>}
              <button type="submit" disabled={!otpSent || loading}
                className="btn-gold w-full py-3.5 rounded-sm text-sm font-semibold mt-2 disabled:opacity-60">
                {loading ? 'Verifying…' : 'Verify & Sign in'}
              </button>
            </form>
          )}

          <p className="text-center text-sm text-stellar-mist mt-6">
            No account?{' '}
            <Link to="/register" className="text-gold-glow hover:underline">Create one free</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
