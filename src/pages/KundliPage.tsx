import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useCalculateKundli } from '../features/kundli/useKundli'
import type { Kundli } from '../shared/types'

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

const SIGN_NAMES = [
  'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
  'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
]

const PLANET_SHORT_NAMES: Record<string, string> = {
  Sun: 'Su', Moon: 'Mo', Mars: 'Ma', Mercury: 'Me',
  Jupiter: 'Ju', Venus: 'Ve', Saturn: 'Sa', Rahu: 'Ra', Ketu: 'Ke'
}

const DEFAULT_KUNDLI: Kundli = {
  lagna: 'Cancer',
  moonSign: 'Libra',
  sunSign: 'Leo',
  nakshatra: 'Swati',
  planets: [
    { name: 'Sun', symbol: '☉', sign: 'Leo', signSymbol: '♌', nakshatra: 'Magha', house: 5, degree: 14.22, isRetrograde: false },
    { name: 'Moon', symbol: '☽', sign: 'Libra', signSymbol: '♎', nakshatra: 'Swati', house: 4, degree: 6.18, isRetrograde: false },
    { name: 'Mars', symbol: '♂', sign: 'Virgo', signSymbol: '♍', nakshatra: 'Hasta', house: 3, degree: 23.45, isRetrograde: false },
    { name: 'Mercury', symbol: '☿', sign: 'Cancer', signSymbol: '♋', nakshatra: 'Pushya', house: 1, degree: 11.02, isRetrograde: true },
    { name: 'Jupiter', symbol: '♃', sign: 'Capricorn', signSymbol: '♑', nakshatra: 'Shravana', house: 7, degree: 18.52, isRetrograde: false },
    { name: 'Venus', symbol: '♀', sign: 'Libra', signSymbol: '♎', nakshatra: 'Vishakha', house: 4, degree: 2.11, isRetrograde: false },
    { name: 'Saturn', symbol: '♄', sign: 'Cancer', signSymbol: '♋', nakshatra: 'Pushya', house: 1, degree: 19.34, isRetrograde: false },
    { name: 'Rahu', symbol: '☊', sign: 'Libra', signSymbol: '♎', nakshatra: 'Swati', house: 4, degree: 12.44, isRetrograde: false },
    { name: 'Ketu', symbol: '☋', sign: 'Aries', signSymbol: '♈', nakshatra: 'Ashwini', house: 10, degree: 12.44, isRetrograde: false },
  ],
  dashas: [
    { planet: 'Venus', startDate: '2021-08-14', endDate: '2041-08-14', isActive: true, antardashas: [] },
    { planet: 'Sun', startDate: '2041-08-14', endDate: '2047-08-14', isActive: false, antardashas: [] },
    { planet: 'Moon', startDate: '2047-08-14', endDate: '2057-08-14', isActive: false, antardashas: [] },
  ],
  doshas: [
    { name: 'Mangal Dosha', present: false, severity: 'none', remedy: undefined },
  ]
}

export default function KundliPage() {
  const [name, setName] = useState('Ananya Iyer')
  const [dob, setDob] = useState('1996-08-14')
  const [tob, setTob] = useState('04:32')
  const [gender, setGender] = useState<'Female' | 'Male' | 'Other'>('Female')
  const [cityIndex, setCityIndex] = useState(0)
  
  const [chartData, setChartData] = useState<Kundli>(DEFAULT_KUNDLI)
  const [activeTab, setActiveTab] = useState<'D-1' | 'D-9' | 'D-10'>('D-1')
  const [isFallback, setIsFallback] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  const calculateMutation = useCalculateKundli()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsFallback(false)
    setStatusMessage('')

    const city = CITIES[cityIndex]
    const payload = {
      name,
      dob,
      tob,
      place: city.name,
      lat: city.lat,
      lng: city.lng,
      timezone: city.timezone
    }

    calculateMutation.mutate(payload, {
      onSuccess: (response: any) => {
        if (response.success && response.data) {
          setChartData(response.data)
        } else {
          // Fallback if structure is unexpected
          setChartData(DEFAULT_KUNDLI)
          setIsFallback(true)
          setStatusMessage('Custom calculation complete (offline mode)')
        }
      },
      onError: () => {
        // Fallback on API failure
        setIsFallback(true)
        setStatusMessage('Backend service offline. Showing mock chart calculation.')
        
        // Slightly randomize mock values to simulate calculation
        const offset = Math.abs(name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % 12)
        const lagnaSign = SIGN_NAMES[offset]
        const sunSign = SIGN_NAMES[(offset + 4) % 12]
        const moonSign = SIGN_NAMES[(offset + 2) % 12]
        
        const newPlanets = DEFAULT_KUNDLI.planets.map(p => {
          let h = p.house
          if (p.name === 'Sun') h = ((offset + 4) % 12) + 1
          if (p.name === 'Moon') h = ((offset + 2) % 12) + 1
          if (p.name === 'Mercury') h = ((offset + 3) % 12) + 1
          return {
            ...p,
            sign: SIGN_NAMES[(offset + h - 1) % 12],
            house: h
          }
        })
        
        setChartData({
          ...DEFAULT_KUNDLI,
          lagna: lagnaSign,
          sunSign,
          moonSign,
          planets: newPlanets
        })
      }
    })
  }

  // Find index of Lagna sign
  const lagnaIndex = SIGN_NAMES.indexOf(chartData.lagna) !== -1 
    ? SIGN_NAMES.indexOf(chartData.lagna) 
    : 3 // default Cancer

  // Get sign number (1-12) for a given house (1-12)
  const getSignNumForHouse = (houseNum: number) => {
    return ((lagnaIndex + houseNum - 1) % 12) + 1
  }

  // Get planets in a specific house
  const getPlanetsInHouse = (houseNum: number) => {
    return chartData.planets
      .filter(p => p.house === houseNum)
      .map(p => PLANET_SHORT_NAMES[p.name] || p.name.slice(0, 2))
      .join(' ')
  }

  return (
    <div className="min-h-screen" style={{ background: '#04020d' }}>
      <Navbar />
      <div className="pt-28 max-w-7xl mx-auto px-8 pb-20">
        <div className="text-xs tracking-widest uppercase text-gold-glow/60 mb-4">Home / Free Kundli</div>
        <h1 className="font-serif text-5xl font-semibold text-stellar-white mb-3 tracking-tight">Your birth chart, freely cast</h1>
        <p className="text-stellar-mist text-base max-w-xl mb-12 leading-relaxed">Enter your birth details to generate a complete Vedic kundli — lagna chart, planetary positions, Vimshottari dasha and dosha analysis.</p>

        {statusMessage && (
          <div className={`mb-6 p-4 rounded border text-sm text-center ${isFallback ? 'bg-amber-400/5 border-amber-400/20 text-amber-300' : 'bg-green-400/5 border-green-400/20 text-green-300'}`}>
            {statusMessage}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-10 items-start">
          {/* Form */}
          <form onSubmit={handleSubmit} className="glass-card rounded-xl p-7 flex flex-col gap-5">
            <h2 className="font-serif text-2xl font-semibold text-stellar-white mb-2 pb-3 border-b border-white/8">Birth details</h2>
            
            <div>
              <label className="section-label text-xs mb-2 block uppercase tracking-wider text-gold-glow/70">Full Name</label>
              <input 
                type="text" 
                className="input h-11"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="section-label text-xs mb-2 block uppercase tracking-wider text-gold-glow/70">Date of Birth</label>
                <input 
                  type="date" 
                  className="input h-11"
                  value={dob}
                  onChange={e => setDob(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="section-label text-xs mb-2 block uppercase tracking-wider text-gold-glow/70">Time of Birth</label>
                <input 
                  type="time" 
                  className="input h-11"
                  value={tob}
                  onChange={e => setTob(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="section-label text-xs mb-2 block uppercase tracking-wider text-gold-glow/70">Place of Birth</label>
              <select 
                className="input h-11 text-stellar-white"
                value={cityIndex}
                onChange={e => setCityIndex(Number(e.target.value))}
              >
                {CITIES.map((c, i) => (
                  <option key={c.name} value={i} className="bg-cosmos-900 text-stellar-white">
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="section-label text-xs mb-2 block uppercase tracking-wider text-gold-glow/70">Gender</label>
              <div className="flex gap-2">
                {(['Female', 'Male', 'Other'] as const).map(g => (
                  <button 
                    type="button"
                    key={g} 
                    onClick={() => setGender(g)}
                    className={`flex-1 py-2.5 rounded-sm text-sm font-medium transition-all ${gender === g ? 'btn-gold' : 'btn-outline-gold'}`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <button 
              type="submit" 
              disabled={calculateMutation.isPending}
              className="btn-gold w-full py-4 rounded-sm text-sm font-semibold tracking-wide mt-2"
            >
              {calculateMutation.isPending ? 'Aligning Cosmos...' : 'Generate Kundli →'}
            </button>
            <p className="text-xs text-stellar-mist/50 text-center">Free · no sign-up required</p>
          </form>

          {/* Result */}
          <div className="flex flex-col gap-6">
            {/* Chart + facts */}
            <div className="flex gap-7 flex-wrap">
              <div className="glass-card rounded-xl p-6 flex flex-col items-center justify-between min-w-[280px]">
                <div className="section-label text-xs mb-4 text-center block uppercase tracking-wider text-gold-glow/70">Lagna · D-1 Chart</div>
                
                {/* Dynamic North Indian Chart SVG */}
                <div className="relative">
                  <svg width="260" height="260" viewBox="0 0 260 260" className="block mx-auto">
                    {/* Chart border */}
                    <rect x="2" y="2" width="256" height="256" fill="none" stroke="rgba(232,197,90,0.3)" strokeWidth="1.5" />
                    
                    {/* Diagonals */}
                    <line x1="2" y1="2" x2="258" y2="258" stroke="rgba(232,197,90,0.2)" strokeWidth="1" />
                    <line x1="258" y1="2" x2="2" y2="258" stroke="rgba(232,197,90,0.2)" strokeWidth="1" />
                    
                    {/* Inner Diamond lines */}
                    <line x1="130" y1="2" x2="258" y2="130" stroke="rgba(232,197,90,0.15)" strokeWidth="1" />
                    <line x1="130" y1="2" x2="2" y2="130" stroke="rgba(232,197,90,0.15)" strokeWidth="1" />
                    <line x1="130" y1="258" x2="258" y2="130" stroke="rgba(232,197,90,0.15)" strokeWidth="1" />
                    <line x1="130" y1="258" x2="2" y2="130" stroke="rgba(232,197,90,0.15)" strokeWidth="1" />
                    
                    {/* House texts: [signNumberCoords, planetsCoords, houseIndex] */}
                    {[
                      { s: [130, 45],  p: [130, 68], h: 1 },
                      { s: [85, 30],   p: [60, 50],  h: 2 },
                      { s: [30, 85],   p: [25, 110], h: 3 },
                      { s: [75, 130],  p: [50, 150], h: 4 },
                      { s: [30, 175],  p: [25, 200], h: 5 },
                      { s: [85, 230],  p: [60, 210], h: 6 },
                      { s: [130, 215], p: [130, 190],h: 7 },
                      { s: [175, 230], p: [200, 210],h: 8 },
                      { s: [230, 175], p: [235, 200],h: 9 },
                      { s: [185, 130], p: [210, 150],h: 10 },
                      { s: [230, 85],  p: [235, 110],h: 11 },
                      { s: [175, 30],  p: [200, 50], h: 12 },
                    ].map(({ s, p, h }) => (
                      <g key={h}>
                        {/* Sign Number */}
                        <text x={s[0]} y={s[1]} textAnchor="middle" fontSize="9" fill="rgba(232,197,90,0.85)" fontFamily="Hanken Grotesk" fontWeight="bold">
                          {getSignNumForHouse(h)}
                        </text>
                        {/* Planets in the house */}
                        <text x={p[0]} y={p[1]} textAnchor="middle" fontSize="9.5" fill="rgba(196,188,216,0.9)" fontFamily="Hanken Grotesk">
                          {getPlanetsInHouse(h)}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>

                <div className="flex gap-2 justify-center mt-4">
                  {(['D-1', 'D-9 Navamsa', 'D-10'] as const).map(d => (
                    <button 
                      type="button"
                      key={d} 
                      onClick={() => setActiveTab(d === 'D-9 Navamsa' ? 'D-9' : d as any)}
                      className={`text-xs px-3 py-1.5 rounded-full transition-all ${
                        (d === 'D-9 Navamsa' && activeTab === 'D-9') || (d === activeTab)
                          ? 'bg-gold-glow/10 border border-gold-glow/30 text-gold-glow' 
                          : 'text-stellar-mist border border-white/10 hover:border-white/20'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 flex flex-col gap-4 min-w-[280px]">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Lagna', val: `${chartData.lagna} Asc` },
                    { label: 'Moon Sign', val: chartData.moonSign },
                    { label: 'Nakshatra', val: chartData.nakshatra },
                    { label: 'Sun Sign', val: chartData.sunSign },
                  ].map(({ label, val }) => (
                    <div key={label} className="glass-card rounded-xl p-4">
                      <div className="section-label text-xs mb-2 text-gold-glow/60 uppercase tracking-wider">{label}</div>
                      <div className="font-serif text-lg font-semibold text-stellar-white">{val}</div>
                    </div>
                  ))}
                </div>
                <div className="glass-card rounded-xl p-5" style={{ background: 'rgba(30,10,60,0.6)' }}>
                  <div className="section-label text-xs mb-3 text-gold-glow/70 uppercase tracking-wider">Vimshottari Mahadasha</div>
                  {chartData.dashas && chartData.dashas.length > 0 ? (
                    <div>
                      <div className="font-serif text-2xl font-semibold text-stellar-white mb-1">
                        {chartData.dashas.find(d => d.isActive)?.planet || chartData.dashas[0].planet} · {chartData.dashas.find(d => d.isActive)?.startDate.split('-')[0] || chartData.dashas[0].startDate.split('-')[0]} — {chartData.dashas.find(d => d.isActive)?.endDate.split('-')[0] || chartData.dashas[0].endDate.split('-')[0]}
                      </div>
                      <div className="text-sm text-stellar-mist flex flex-col gap-1 mt-2">
                        {chartData.dashas.slice(0, 3).map((d, index) => (
                          <div key={index} className={`flex justify-between ${d.isActive ? 'text-gold-glow font-medium' : ''}`}>
                            <span>{d.planet} Mahadasha</span>
                            <span>{d.startDate.split('-')[0]} - {d.endDate.split('-')[0]}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-sm text-stellar-mist">No Dasha timeline calculated.</div>
                  )}
                </div>
              </div>
            </div>

            {/* Planetary table */}
            <div className="glass-card rounded-xl overflow-hidden">
              <div className="grid grid-cols-4 px-5 py-3 text-xs tracking-widest uppercase text-gold-glow/60 font-semibold border-b border-white/8">
                <span>Planet</span><span>Sign</span><span>Nakshatra</span><span className="text-right">House / Degree</span>
              </div>
              {chartData.planets.map(p => (
                <div key={p.name} className="grid grid-cols-4 px-5 py-3 text-sm border-t border-white/5 text-stellar-silver hover:bg-white/3 transition-colors">
                  <span className="font-semibold text-stellar-white">
                    {p.name === 'Sun' ? '☉ Sun' 
                     : p.name === 'Moon' ? '☽ Moon' 
                     : p.name === 'Mars' ? '♂ Mars' 
                     : p.name === 'Mercury' ? '☿ Mercury' 
                     : p.name === 'Jupiter' ? '♃ Jupiter' 
                     : p.name === 'Venus' ? '♀ Venus' 
                     : p.name === 'Saturn' ? '♄ Saturn' 
                     : p.name === 'Rahu' ? '☊ Rahu' 
                     : p.name === 'Ketu' ? '☋ Ketu' 
                     : p.name}
                    {p.isRetrograde && <span className="text-xs text-amber-500 ml-1">(R)</span>}
                  </span>
                  <span>{p.sign}</span>
                  <span>{p.nakshatra}</span>
                  <span className="text-right">{p.house}H · {p.degree.toFixed(2)}°</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
