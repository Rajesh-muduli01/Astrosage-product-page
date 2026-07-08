import { useQuery } from '@tanstack/react-query'
import { get } from '../../shared/api/client'
import { ENDPOINTS } from '../../shared/api/endpoints'
import { queryKeys } from '../../shared/api/queryKeys'
import type { Panchang } from '../../shared/types'

const MOCK_PANCHANG: Panchang = {
  date: 'Sunday, 28 June 2026',
  tithi: 'Shukla Tritiya',          tithiEnd:      'upto 14:21, then Chaturthi',
  nakshatra: 'Pushya',              nakshatraEnd:  'upto 11:46, then Ashlesha',
  yoga: 'Saubhagya',                yogaEnd:       'upto 18:03',
  karana: 'Gara',
  vara: 'Ravivar',
  sunrise: '05:52', sunset: '18:41', moonrise: '08:30',
  auspicious: [
    { name: 'Abhijit Muhurat', start: '11:58', end: '12:51' },
    { name: 'Brahma Muhurat',  start: '04:16', end: '05:04' },
    { name: 'Amrit Kaal',      start: '19:20', end: '20:54' },
    { name: 'Vijaya Muhurat',  start: '14:35', end: '15:28' },
  ],
  inauspicious: [
    { name: 'Rahu Kaal',  start: '17:05', end: '18:41' },
    { name: 'Yamaganda',  start: '12:16', end: '13:52' },
    { name: 'Gulika Kaal',start: '15:28', end: '17:05' },
    { name: 'Dur Muhurat',start: '16:54', end: '17:47' },
  ],
  choghadiya: [
    { name: 'Amrit',  start: '05:52', end: '07:28', quality: 'good'    },
    { name: 'Kaal',   start: '07:28', end: '09:04', quality: 'bad'     },
    { name: 'Shubh',  start: '09:04', end: '10:40', quality: 'good'    },
    { name: 'Rog',    start: '10:40', end: '12:16', quality: 'neutral' },
    { name: 'Udveg',  start: '12:16', end: '13:52', quality: 'neutral' },
    { name: 'Char',   start: '13:52', end: '15:28', quality: 'good'    },
    { name: 'Labh',   start: '15:28', end: '17:05', quality: 'good'    },
    { name: 'Amrit',  start: '17:05', end: '18:41', quality: 'good'    },
  ],
}

export function usePanchang(date: string = 'today', cityId: string = 'chennai') {
  return useQuery({
    queryKey: queryKeys.panchang(date, cityId),
    queryFn: async () => {
      try {
        return await get<Panchang>(ENDPOINTS.panchang.byDate(date, cityId))
      } catch {
        return MOCK_PANCHANG
      }
    },
    staleTime: 1000 * 60 * 60 * 6, // 6h — panchang changes daily not hourly
  })
}
