import { useState, useRef, useEffect } from 'react'
import GlassCard from '../components/GlassCard'

interface Message {
  role: 'user' | 'ai'
  content: string
}

const INITIAL_MESSAGES: Message[] = [
  { role: 'ai',  content: "Namaste \u2726 I've read your chart. Venus rules your current period \u2014 a time of beauty, relationships and creative expansion. What would you like to explore?" },
  { role: 'user', content: 'What does my Jupiter transit mean this month?' },
  { role: 'ai',  content: "Jupiter moves through your 9th house of higher wisdom until late July. Travel, teaching and spiritual inquiry are strongly favoured. A significant connection may arrive through education or faith." },
]

const SUGGESTIONS = ['Love this week ✦', 'Career this month', 'Is today auspicious?']

const FEATURES = [
  { title: 'Chart-aware answers',      desc: 'Reads your kundli, dashas and current transits before it replies.' },
  { title: 'Always on, in your language', desc: 'Hindi, English, Tamil and more — 24 hours a day.' },
  { title: 'Bridge to a human astrologer', desc: 'Hand off to a verified expert whenever you want a deeper reading.' },
]

export default function AISection() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [input, setInput]       = useState('')
  const [loading, setLoading]   = useState(false)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, loading])

  function send(text?: string) {
    const q = (text ?? input).trim()
    if (!q) return
    setMessages(m => [...m, { role: 'user', content: q }])
    setInput('')
    setLoading(true)
    setTimeout(() => {
      setMessages(m => [...m, {
        role: 'ai',
        content: 'The celestial pattern around your question is clear… Saturn\'s discipline meets Mercury\'s clarity this week. Proceed with intention, not urgency.'
      }])
      setLoading(false)
    }, 1400)
  }

  return (
    <section id="ai" className="py-24 relative overflow-hidden"
      style={{ background: 'radial-gradient(ellipse 100% 60% at 30% 60%, rgba(20,10,50,0.6) 0%, #04020d 70%)' }}>
      {/* Decorative gold line */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(232,197,90,0.15), transparent)' }} />

      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-2 gap-16 items-center">

          {/* Copy */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-glow/60" />
              <span className="section-label">AstroVeda AI</span>
            </div>
            <h2 className="font-serif font-semibold leading-tight mb-5"
              style={{ fontSize: 'clamp(38px,4vw,58px)', letterSpacing: '-0.4px' }}>
              <span className="text-stellar-white">An astrologer that</span><br />
              <span className="font-italic gold-text italic">never sleeps.</span>
            </h2>
            <p className="text-stellar-silver text-base leading-relaxed max-w-sm mb-8">
              Trained on classical Vedic texts and your birth chart, AstroVeda AI
              answers in seconds — any hour, any question.
            </p>
            <div className="flex flex-col gap-5 mb-8">
              {FEATURES.map(f => (
                <div key={f.title} className="flex items-start gap-4">
                  <span className="text-gold-glow mt-0.5 text-base leading-none shrink-0">✦</span>
                  <div>
                    <div className="font-semibold text-stellar-white text-sm mb-1">{f.title}</div>
                    <div className="text-stellar-mist text-sm leading-relaxed">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-stellar-mist/60 max-w-xs leading-relaxed">
              For guidance and reflection only. Not a substitute for professional advice.
            </p>
          </div>

          {/* Chat panel */}
          <div className="glass-card rounded-2xl overflow-hidden shadow-glass-lg"
            style={{ border: '1px solid rgba(232,197,90,0.2)' }}>
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4"
              style={{ borderBottom: '1px solid rgba(232,197,90,0.12)', background: 'rgba(0,0,0,0.2)' }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-gold-glow text-lg"
                style={{ border: '1px solid rgba(232,197,90,0.35)', background: 'radial-gradient(circle, #1a0842, #080618)' }}>
                ✦
              </div>
              <div className="flex-1">
                <div className="font-serif text-lg font-semibold text-stellar-white leading-tight">AstroVeda AI</div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-xs tracking-widest uppercase text-stellar-mist/70 font-medium">Online · reads your chart</span>
                </div>
              </div>
              <span className="text-xs tracking-widest uppercase text-gold-glow font-semibold px-3 py-1.5 rounded-sm"
                style={{ border: '1px solid rgba(232,197,90,0.3)' }}>Free</span>
            </div>

            {/* Messages */}
            <div ref={listRef} className="h-72 overflow-y-auto p-5 flex flex-col gap-4 scroll-smooth"
              style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(232,197,90,0.15) transparent' }}>
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs px-4 py-3 text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-gold-dim/20 text-stellar-white rounded-xl rounded-tr-sm border border-gold-glow/20'
                      : 'bg-white/5 text-stellar-silver rounded-xl rounded-tl-sm border border-white/8'
                  }`}>
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="px-4 py-3 text-sm text-gold-glow/70 italic font-serif rounded-xl rounded-tl-sm border border-gold-glow/15 bg-gold-dim/8">
                    Reading the stars…
                  </div>
                </div>
              )}
            </div>

            {/* Suggestions */}
            <div className="flex gap-2 px-5 pb-3 flex-wrap">
              {SUGGESTIONS.map(s => (
                <button key={s} onClick={() => send(s)}
                  className="text-xs text-stellar-silver/80 px-3 py-1.5 rounded-full transition-all hover:text-gold-glow hover:border-gold-glow/40"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                  {s}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="flex items-center gap-3 px-4 py-3"
              style={{ borderTop: '1px solid rgba(232,197,90,0.1)', background: 'rgba(0,0,0,0.25)' }}>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
                placeholder="Ask anything about your stars…"
                className="flex-1 bg-transparent border-none outline-none text-sm text-stellar-white placeholder:text-stellar-mist/40 px-2 py-2"
                style={{ fontFamily: 'Hanken Grotesk, sans-serif' }}
              />
              <button onClick={() => send()}
                className="w-10 h-10 rounded-full btn-gold flex items-center justify-center text-lg font-bold shrink-0">
                ↑
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
