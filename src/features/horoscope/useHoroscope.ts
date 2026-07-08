import { useQuery } from '@tanstack/react-query'
import { get } from '../../shared/api/client'
import { ENDPOINTS } from '../../shared/api/endpoints'
import { queryKeys } from '../../shared/api/queryKeys'
import type { HoroscopeReading, ZodiacSign, HoroscopePeriod } from '../../shared/types'

// ─── Mock data — swapped for real API when backend is ready ──────────────────
function mockReading(sign: ZodiacSign, period: HoroscopePeriod): HoroscopeReading {
  return {
    sign,
    period,
    date: new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
    quote: 'A door you thought closed is quietly left ajar — walk toward it.',
    body: [
      "The Moon's transit through your seventh house of partnership softens a tension that has lingered for weeks. Old pride loosens its grip, and a conversation you've been avoiding becomes not only possible but welcome. Speak first, and speak gently.",
      "At work, Mercury favours clear, unhurried communication — put the important thing in writing before noon. Financially, resist an impulse dressed up as opportunity; the stars reward patience over the next fortnight.",
    ],
    metrics: [
      { label: 'Love',   score: 72, text: 'Favourable' },
      { label: 'Career', score: 58, text: 'Steady'     },
      { label: 'Health', score: 85, text: 'Strong'     },
      { label: 'Money',  score: 40, text: 'Cautious'   },
    ],
    lucky: { color: 'Gold', number: 5, direction: 'East', time: '3 – 4 PM' },
    compatibility: { sign: 'aquarius', description: 'Opposite signs draw close — a magnetic, balancing day.' },
  }
}

// ─── Single sign reading ──────────────────────────────────────────────────────
export function useHoroscopeReading(sign: ZodiacSign, period: HoroscopePeriod) {
  return useQuery({
    queryKey: queryKeys.horoscope(sign, period),
    queryFn: async () => {
      try {
        return await get<HoroscopeReading>(ENDPOINTS.horoscope.reading(sign, period))
      } catch {
        // Fallback to mock while backend isn't ready
        return mockReading(sign, period)
      }
    },
    staleTime: 1000 * 60 * 60, // 1h — readings change daily
  })
}

// ─── All signs at once (for the "Readings for every sign" grid) ───────────────
export function useAllHoroscopes(period: HoroscopePeriod) {
  return useQuery({
    queryKey: queryKeys.allHoroscopes(period),
    queryFn: async () => {
      try {
        return await get<HoroscopeReading[]>(ENDPOINTS.horoscope.allSigns(period))
      } catch {
        const signs: ZodiacSign[] = [
          'aries','taurus','gemini','cancer','leo','virgo',
          'libra','scorpio','sagittarius','capricorn','aquarius','pisces',
        ]
        return signs.map(s => mockReading(s, period))
      }
    },
    staleTime: 1000 * 60 * 60,
  })
}
