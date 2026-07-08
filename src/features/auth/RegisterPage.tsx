import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from './AuthContext'
import Starfield from '../../components/Starfield'

export default function RegisterPage() {
  const [name, setName]         = useState('')
  const [email, setEmail]       = useState('')
  const [phone, setPhone]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  const { register } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await register({ name, email, phone, password })
      navigate('/onboarding/birth-data')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  const fields = [
    { label: 'Full name',  value: name,     set: setName,     type: 'text',     placeholder: 'Ananya Iyer' },
    { label: 'Email',      value: email,    set: setEmail,    type: 'email',    placeholder: 'you@example.com' },
    { label: 'Phone',      value: phone,    set: setPhone,    type: 'tel',      placeholder: '+91 98765 43210' },
    { label: 'Password',   value: password, set: setPassword, type: 'password', placeholder: 'Min. 8 characters' },
  ]

  return (
    <div className="min-h-screen flex items-center justify-center relative py-16"
      style={{ background: 'radial-gradient(ellipse 130% 90% at 60% 10%, #1a0842 0%, #04020d 70%)' }}>
      <Starfield count={80} />

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2.5 no-underline">
            <span className="text-gold-glow text-2xl">✶</span>
            <span className="font-serif text-2xl font-semibold text-stellar-white">AstroVeda</span>
          </Link>
          <p className="text-stellar-mist text-sm mt-2">Create your free account</p>
        </div>

        <div className="glass-card rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {fields.map(f => (
              <div key={f.label}>
                <label className="section-label text-xs block mb-2">{f.label}</label>
                <input
                  value={f.value}
                  onChange={e => f.set(e.target.value)}
                  type={f.type}
                  required={f.type !== 'tel'}
                  placeholder={f.placeholder}
                  className="w-full h-11 glass-card rounded-md px-4 text-sm text-stellar-white placeholder:text-stellar-mist/40 outline-none focus:border-gold-glow/50 transition-colors"
                />
              </div>
            ))}

            {error && <p className="text-red-400 text-xs">{error}</p>}

            <button type="submit" disabled={loading}
              className="btn-gold w-full py-3.5 rounded-sm text-sm font-semibold mt-2 disabled:opacity-60">
              {loading ? 'Creating account…' : 'Create account'}
            </button>

            <p className="text-xs text-stellar-mist/60 text-center leading-relaxed">
              By creating an account you agree to our Terms of Service and Privacy Policy.
            </p>
          </form>

          <p className="text-center text-sm text-stellar-mist mt-6">
            Already have one?{' '}
            <Link to="/login" className="text-gold-glow hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
