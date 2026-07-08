import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useCompatibility } from '../features/kundli/useKundli'
import type { Compatibility } from '../shared/types'

const CITIES = [
  { name: 'Chennai, Tamil Nadu, India', lat: 13.0827, lng: 80.2707, timezone: 'Asia/Kolkata' },
  { name: 'Delhi, India', lat: 28.6139, lng: 77.2090, timezone: 'Asia/Kolkata' },
  { name: 'Mumbai, Maharashtra, India', lat: 19.0760, lng: 72.8777, timezone: 'Asia/Kolkata' },
  { name: 'Kolkata, West Bengal, India', lat: 22.5726, lng: 88.3639, timezone: 'Asia/Kolkata' },
  { name: 'Pune, Maharashtra, India', lat: 18.5204, lng: 73.8567, timezone: 'Asia/Kolkata' },
  { name: 'Bangalore, Karnataka, India', lat: 12.9716, lng: 77.5946, timezone: 'Asia/Kolkata' },
  { name: 'London, United Kingdom', lat: 51.5074, lng: -0.1278, timezone: 'Europe/London' },
  { name: 'New York, USA', lat: 40.7128, lng: -74.0060, timezone: 'America/New_York' },
]

const DEFAULT_COMPATIBILITY: Compatibility = {
  gunaScore: 28,
  maxScore: 36,
  verdict: 'Excellent match',
  kootas: [
    { name: 'Varna', governs: 'Spiritual compatibility', scored: 1, max: 1 },
    { name: 'Vashya', governs: 'Mutual attraction', scored: 2, max: 2 },
    { name: 'Tara', governs: 'Health & wellbeing', scored: 3, max: 3 },
    { name: 'Yoni', governs: 'Physical intimacy', scored: 3, max: 4 },
    { name: 'Graha Maitri', governs: 'Mental affinity', scored: 5, max: 5 },
    { name: 'Gana', governs: 'Temperament', scored: 5, max: 6 },
    { name: 'Bhakoot', governs: 'Love & family', scored: 7, max: 7 },
    { name: 'Nadi', governs: 'Health & progeny', scored: 2, max: 8 },
  ],
  doshas: [
    { name: 'Mangal (Manglik) Dosha', present: false, severity: 'none', remedy: 'Balanced' },
    { name: 'Nadi Dosha', present: true, severity: 'mild', remedy: 'Present · remediable' },
    { name: 'Bhakoot Dosha', present: false, severity: 'none', remedy: 'None' },
  ]
}

export default function MatchmakingPage() {
  const [brideName, setBrideName] = useState('Ananya Iyer')
  const [brideDob, setBrideDob] = useState('1996-08-14')
  const [brideTob, setBrideTob] = useState('04:32')
  const [brideCityIndex, setBrideCityIndex] = useState(0)

  const [groomName, setGroomName] = useState('Rohan Mehta')
  const [groomDob, setGroomDob] = useState('1994-03-02')
  const [groomTob, setGroomTob] = useState('21:15')
  const [groomCityIndex, setGroomCityIndex] = useState(2) // Mumbai

  const [compatData, setCompatData] = useState<Compatibility>(DEFAULT_COMPATIBILITY)
  const [isFallback, setIsFallback] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  const compatMutation = useCompatibility()

  const handleMatch = (e: React.FormEvent) => {
    e.preventDefault()
    setIsFallback(false)
    setStatusMessage('')

    const brideCity = CITIES[brideCityIndex]
    const groomCity = CITIES[groomCityIndex]

    const payload = {
      person1: {
        name: brideName,
        dob: brideDob,
        tob: brideTob,
        place: brideCity.name,
        lat: brideCity.lat,
        lng: brideCity.lng,
        timezone: brideCity.timezone
      },
      person2: {
        name: groomName,
        dob: groomDob,
        tob: groomTob,
        place: groomCity.name,
        lat: groomCity.lat,
        lng: groomCity.lng,
        timezone: groomCity.timezone
      }
    }

    compatMutation.mutate(payload, {
      onSuccess: (response: any) => {
        if (response.success && response.data) {
          // Map backend response fields to local format
          const d = response.data
          setCompatData({
            gunaScore: d.gunaScore,
            maxScore: d.maxScore || 36,
            verdict: d.verdict,
            kootas: d.kootas.map((k: any) => ({
              name: k.name,
              governs: k.governs,
              scored: k.scored,
              max: k.max
            })),
            doshas: [
              { name: 'Mangal (Manglik) Dosha', present: false, severity: 'none', remedy: 'Balanced' },
              { name: 'Nadi Dosha', present: d.nadiDosha, severity: d.nadiDosha ? 'mild' : 'none', remedy: d.nadiDosha ? 'Present · remediable' : 'None' },
              { name: 'Bhakoot Dosha', present: false, severity: 'none', remedy: 'None' },
            ]
          })
        } else {
          setCompatData(DEFAULT_COMPATIBILITY)
          setIsFallback(true)
          setStatusMessage('Compatibility complete (offline mode)')
        }
      },
      onError: () => {
        setIsFallback(true)
        setStatusMessage('Backend service offline. Showing mock matchmaking calculation.')
        
        // Deterministically generate a score based on names
        const combinedLength = (brideName + groomName).length
        const generatedScore = 18 + (combinedLength % 18) // Score between 18 and 35
        
        let verdict = 'Average match'
        if (generatedScore >= 28) verdict = 'Excellent match'
        else if (generatedScore >= 21) verdict = 'Good match'

        const updatedKootas = DEFAULT_COMPATIBILITY.kootas.map(k => {
          const ratio = generatedScore / 36
          const scored = Math.min(k.max, Math.round(k.max * ratio + (combinedLength % 2 ? 0.5 : -0.5)))
          return { ...k, scored: Math.max(0, scored) }
        })

        const finalScore = updatedKootas.reduce((sum, k) => sum + k.scored, 0)
        
        setCompatData({
          ...DEFAULT_COMPATIBILITY,
          gunaScore: finalScore,
          verdict,
          kootas: updatedKootas,
          doshas: [
            { name: 'Mangal (Manglik) Dosha', present: finalScore % 3 === 0, severity: finalScore % 3 === 0 ? 'mild' : 'none', remedy: finalScore % 3 === 0 ? 'Present · remediable' : 'Balanced' },
            { name: 'Nadi Dosha', present: finalScore % 4 === 0, severity: finalScore % 4 === 0 ? 'mild' : 'none', remedy: finalScore % 4 === 0 ? 'Present · remediable' : 'None' },
            { name: 'Bhakoot Dosha', present: false, severity: 'none', remedy: 'None' }
          ]
        })
      }
    })
  }

  // Calculate conic deg for conic-gradient
  const scorePercentage = (compatData.gunaScore / compatData.maxScore) * 100
  const deg = (scorePercentage / 100) * 360

  return (
    <div className="min-h-screen" style={{ background: '#04020d' }}>
      <Navbar />
      <div className="pt-28 max-w-6xl mx-auto px-8 pb-20">
        <div className="text-xs tracking-widest uppercase text-gold-glow/60 mb-4 text-center">Home / Matchmaking</div>
        <h1 className="font-serif text-5xl font-semibold text-stellar-white text-center mb-3 tracking-tight">Kundli Milan</h1>
        <p className="text-stellar-mist text-base text-center max-w-md mx-auto mb-12">Ashtakoota compatibility across the eight kootas — the classical 36-point measure of marriage harmony.</p>

        {statusMessage && (
          <div className={`mb-8 p-4 rounded border text-sm text-center ${isFallback ? 'bg-amber-400/5 border-amber-400/20 text-amber-300' : 'bg-green-400/5 border-green-400/20 text-green-300'}`}>
            {statusMessage}
          </div>
        )}

        {/* Forms + Score */}
        <form onSubmit={handleMatch} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-7 items-stretch">
            {/* Bride */}
            <div className="glass-card rounded-xl p-7">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-9 h-9 rounded-full flex items-center justify-center text-gold-glow text-base" style={{ border: '1px solid rgba(232,197,90,0.3)' }}>♀</span>
                <h2 className="font-serif text-xl font-semibold text-stellar-white">Bride</h2>
              </div>
              
              <div className="mb-4">
                <label className="section-label text-xs mb-2 block uppercase tracking-wider text-gold-glow/70">Name</label>
                <input 
                  type="text" 
                  className="input h-11"
                  value={brideName}
                  onChange={e => setBrideName(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="section-label text-xs mb-2 block uppercase tracking-wider text-gold-glow/70">Date of Birth</label>
                  <input 
                    type="date" 
                    className="input h-11"
                    value={brideDob}
                    onChange={e => setBrideDob(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="section-label text-xs mb-2 block uppercase tracking-wider text-gold-glow/70">Time of Birth</label>
                  <input 
                    type="time" 
                    className="input h-11"
                    value={brideTob}
                    onChange={e => setBrideTob(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="section-label text-xs mb-2 block uppercase tracking-wider text-gold-glow/70">Place of Birth</label>
                <select 
                  className="input h-11 text-stellar-white"
                  value={brideCityIndex}
                  onChange={e => setBrideCityIndex(Number(e.target.value))}
                >
                  {CITIES.map((c, i) => (
                    <option key={c.name} value={i} className="bg-cosmos-900 text-stellar-white">
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Score */}
            <div className="flex flex-col items-center justify-center gap-4 px-2 py-6 md:py-0">
              <div 
                className="relative w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500"
                style={{ 
                  background: `conic-gradient(#c8941a 0deg ${deg}deg, rgba(255,255,255,0.06) ${deg}deg 360deg)` 
                }}
              >
                <div className="w-24 h-24 rounded-full flex flex-col items-center justify-center" style={{ background: '#04020d' }}>
                  <span className="font-serif text-3xl font-semibold text-stellar-white leading-none">{compatData.gunaScore}</span>
                  <span className="text-sm text-stellar-mist">/36</span>
                </div>
              </div>
              <div className="text-center">
                <div className="section-label text-xs mb-1 uppercase tracking-wider text-gold-glow/70">Guna score</div>
                <div className={`text-sm font-semibold ${compatData.gunaScore >= 28 ? 'text-emerald-400' : compatData.gunaScore >= 18 ? 'text-amber-400' : 'text-red-400'}`}>
                  {compatData.verdict}
                </div>
              </div>
              <div className="w-px h-8 bg-white/10 hidden md:block" />
              <span className="text-2xl text-gold-glow/60">♡</span>
            </div>

            {/* Groom */}
            <div className="glass-card rounded-xl p-7">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-9 h-9 rounded-full flex items-center justify-center text-gold-glow text-base" style={{ border: '1px solid rgba(232,197,90,0.3)' }}>♂</span>
                <h2 className="font-serif text-xl font-semibold text-stellar-white">Groom</h2>
              </div>

              <div className="mb-4">
                <label className="section-label text-xs mb-2 block uppercase tracking-wider text-gold-glow/70">Name</label>
                <input 
                  type="text" 
                  className="input h-11"
                  value={groomName}
                  onChange={e => setGroomName(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="section-label text-xs mb-2 block uppercase tracking-wider text-gold-glow/70">Date of Birth</label>
                  <input 
                    type="date" 
                    className="input h-11"
                    value={groomDob}
                    onChange={e => setGroomDob(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="section-label text-xs mb-2 block uppercase tracking-wider text-gold-glow/70">Time of Birth</label>
                  <input 
                    type="time" 
                    className="input h-11"
                    value={groomTob}
                    onChange={e => setGroomTob(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="section-label text-xs mb-2 block uppercase tracking-wider text-gold-glow/70">Place of Birth</label>
                <select 
                  className="input h-11 text-stellar-white"
                  value={groomCityIndex}
                  onChange={e => setGroomCityIndex(Number(e.target.value))}
                >
                  {CITIES.map((c, i) => (
                    <option key={c.name} value={i} className="bg-cosmos-900 text-stellar-white">
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          
          <div className="text-center mb-10 mt-2">
            <button 
              type="submit" 
              disabled={compatMutation.isPending}
              className="btn-gold px-12 py-4 rounded-sm text-sm font-semibold tracking-wide"
            >
              {compatMutation.isPending ? 'Calculating Alignment...' : 'Match Horoscopes →'}
            </button>
          </div>
        </form>

        {/* Kootas + Dosha */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-7">
          <div className="glass-card rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-white/8">
              <h2 className="font-serif text-xl font-semibold text-stellar-white">The eight kootas</h2>
            </div>
            <div className="grid grid-cols-3 px-5 py-3 text-xs tracking-widest uppercase text-gold-glow/60 font-semibold border-b border-white/5">
              <span>Koota</span><span>Governs</span><span className="text-right">Points</span>
            </div>
            {compatData.kootas.map(k => (
              <div key={k.name} className="grid grid-cols-3 px-5 py-3.5 text-sm border-t border-white/5 hover:bg-white/3 transition-colors text-stellar-silver">
                <span className="font-semibold text-stellar-white">{k.name}</span>
                <span className="text-stellar-mist">{k.governs}</span>
                <span className="text-right font-semibold text-stellar-white">{k.scored} / {k.max}</span>
              </div>
            ))}
            <div className="grid grid-cols-3 px-5 py-4 border-t border-gold-glow/20 bg-gold-dim/10">
              <span className="font-bold text-stellar-white text-base">Total</span><span></span>
              <span className="text-right font-bold font-serif text-xl text-gold-glow">{compatData.gunaScore} / 36</span>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="glass-card rounded-xl p-6">
              <h3 className="font-serif text-xl font-semibold text-stellar-white mb-5">Dosha check</h3>
              {compatData.doshas.map(d => {
                const isBad = d.present || d.remedy?.toLowerCase().includes('present')
                const colorClasses = isBad
                  ? 'text-amber-400 border-amber-400/30 bg-amber-400/10'
                  : 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10'
                return (
                  <div key={d.name} className="flex items-center justify-between mb-4 last:mb-0">
                    <span className="text-sm text-stellar-silver">{d.name}</span>
                    <span className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${colorClasses}`}>
                      {d.remedy}
                    </span>
                  </div>
                )
              })}
            </div>
            <div className="glass-card rounded-xl p-6" style={{ background: 'rgba(30,10,60,0.6)' }}>
              <div className="section-label mb-3 text-gold-glow/70 uppercase tracking-wider">The verdict</div>
              <p className="font-serif text-xl text-stellar-white leading-snug font-medium mb-5">
                {compatData.gunaScore >= 28 
                  ? 'A highly compatible and auspicious union, promising long-term harmony and mutual growth.' 
                  : compatData.gunaScore >= 18 
                  ? 'A compatible match. A few differences in temperaments can be easily resolved through advice and remedies.' 
                  : 'Low compatibility score. Consult with a Vedic astrologer for remedies and guidance.'}
              </p>
              <a href="/astrologers" className="btn-gold inline-block px-6 py-3 rounded-sm text-sm no-underline text-center">Discuss with an astrologer →</a>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
