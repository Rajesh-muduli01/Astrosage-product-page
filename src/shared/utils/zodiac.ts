import type { ZodiacSign } from '../types'

export const ZODIAC_META: Record<ZodiacSign, {
  symbol:  string
  sanskrit: string
  dateRange: string
  element: string
  modality: string
  ruler: string
}> = {
  aries:       { symbol: '♈', sanskrit: 'Mesha',    dateRange: 'Mar 21 – Apr 19', element: 'Fire',  modality: 'Cardinal', ruler: 'Mars'    },
  taurus:      { symbol: '♉', sanskrit: 'Vrishabha', dateRange: 'Apr 20 – May 20', element: 'Earth', modality: 'Fixed',    ruler: 'Venus'   },
  gemini:      { symbol: '♊', sanskrit: 'Mithuna',  dateRange: 'May 21 – Jun 20', element: 'Air',   modality: 'Mutable',  ruler: 'Mercury' },
  cancer:      { symbol: '♋', sanskrit: 'Karka',    dateRange: 'Jun 21 – Jul 22', element: 'Water', modality: 'Cardinal', ruler: 'Moon'    },
  leo:         { symbol: '♌', sanskrit: 'Simha',    dateRange: 'Jul 23 – Aug 22', element: 'Fire',  modality: 'Fixed',    ruler: 'Sun'     },
  virgo:       { symbol: '♍', sanskrit: 'Kanya',    dateRange: 'Aug 23 – Sep 22', element: 'Earth', modality: 'Mutable',  ruler: 'Mercury' },
  libra:       { symbol: '♎', sanskrit: 'Tula',     dateRange: 'Sep 23 – Oct 22', element: 'Air',   modality: 'Cardinal', ruler: 'Venus'   },
  scorpio:     { symbol: '♏', sanskrit: 'Vrischika',dateRange: 'Oct 23 – Nov 21', element: 'Water', modality: 'Fixed',    ruler: 'Mars'    },
  sagittarius: { symbol: '♐', sanskrit: 'Dhanu',    dateRange: 'Nov 22 – Dec 21', element: 'Fire',  modality: 'Mutable',  ruler: 'Jupiter' },
  capricorn:   { symbol: '♑', sanskrit: 'Makara',   dateRange: 'Dec 22 – Jan 19', element: 'Earth', modality: 'Cardinal', ruler: 'Saturn'  },
  aquarius:    { symbol: '♒', sanskrit: 'Kumbha',   dateRange: 'Jan 20 – Feb 18', element: 'Air',   modality: 'Fixed',    ruler: 'Saturn'  },
  pisces:      { symbol: '♓', sanskrit: 'Meena',    dateRange: 'Feb 19 – Mar 20', element: 'Water', modality: 'Mutable',  ruler: 'Jupiter' },
}

export const ZODIAC_SIGNS: ZodiacSign[] = Object.keys(ZODIAC_META) as ZodiacSign[]

export function getZodiacDeg(sign: ZodiacSign): number {
  return ZODIAC_SIGNS.indexOf(sign) * 30
}
