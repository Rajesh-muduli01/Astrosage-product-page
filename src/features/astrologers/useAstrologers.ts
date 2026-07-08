import { useQuery, useInfiniteQuery } from '@tanstack/react-query'
import { get } from '../../shared/api/client'
import { ENDPOINTS } from '../../shared/api/endpoints'
import { queryKeys } from '../../shared/api/queryKeys'
import type { Astrologer, Review, AvailabilitySlot, PaginatedResult } from '../../shared/types'

export interface AstrologerFilters {
  specialties?: string[]
  languages?:   string[]
  minPrice?:    number
  maxPrice?:    number
  onlineOnly?:  boolean
  freeFirst?:   boolean
  sortBy?:      'recommended' | 'rating' | 'price_asc' | 'price_desc' | 'experience'
  search?:      string
  page?:        number
  pageSize?:    number
}

// ─── Static mock data (replace with real API calls) ──────────────────────────
const MOCK_ASTROLOGERS: Astrologer[] = [
  { id:'1', name:'Pt. Raghav Sharma',  initials:'RS', bio:'18 years of Vedic wisdom.', specialties:['Vedic','Vimshottari'], languages:['Hindi','English'], experience:18, rating:4.9, reviewCount:12400, consultationCount:8200, pricePerMin:19, status:'online',      isFeatured:true,  badges:['Top Rated'], avatarColor:'#2a1f4a' },
  { id:'2', name:'Meera Krishnan',      initials:'MK', bio:'Tarot and relationship guidance.', specialties:['Tarot','Relationships'], languages:['English','Tamil'], experience:11, rating:4.8, reviewCount:9100,  consultationCount:5600, pricePerMin:24, status:'online',      isFeatured:true,  badges:[], avatarColor:'#1a2540' },
  { id:'3', name:'Acharya Vinod',       initials:'AV', bio:'Master of Numerology & Vastu.', specialties:['Numerology','Vastu'], languages:['Hindi'], experience:25, rating:5.0, reviewCount:20800, consultationCount:12000, pricePerMin:32, status:'in_session', isFeatured:true,  badges:['Expert'], avatarColor:'#261a3a' },
  { id:'4', name:'Sunita Desai',        initials:'SD', bio:'Career and Vedic astrology.', specialties:['Vedic','Career'], languages:['Hindi','Marathi'], experience:14, rating:4.9, reviewCount:15200, consultationCount:9400, pricePerMin:16, status:'online',      isFeatured:false, badges:[], avatarColor:'#1e2440' },
  { id:'5', name:'Jyoti Bhardwaj',      initials:'JB', bio:'Tarot and KP System specialist.', specialties:['Tarot','KP System'], languages:['English','Punjabi'], experience:9, rating:4.7, reviewCount:6000,  consultationCount:3800, pricePerMin:14, status:'online',      isFeatured:false, badges:[], avatarColor:'#1f1a38' },
  { id:'6', name:'Harish Nair',         initials:'HN', bio:'Prashna and health astrology.', specialties:['Vedic','Prashna'], languages:['Malayalam','English'], experience:21, rating:4.9, reviewCount:11300, consultationCount:7100, pricePerMin:28, status:'online',      isFeatured:false, badges:['Top Rated'], avatarColor:'#1a2030' },
]

// ─── List / search astrologers ────────────────────────────────────────────────
export function useAstrologers(filters: AstrologerFilters = {}) {
  return useQuery({
    queryKey: queryKeys.astrologers(filters),
    queryFn: async (): Promise<PaginatedResult<Astrologer>> => {
      try {
        return await get<PaginatedResult<Astrologer>>(ENDPOINTS.astrologers.list, filters as Record<string, unknown>)
      } catch {
        let results = [...MOCK_ASTROLOGERS]
        if (filters.onlineOnly) results = results.filter(a => a.status === 'online')
        if (filters.search) {
          const q = filters.search.toLowerCase()
          results = results.filter(a =>
            a.name.toLowerCase().includes(q) ||
            a.specialties.some(s => s.toLowerCase().includes(q))
          )
        }
        if (filters.specialties?.length) {
          results = results.filter(a =>
            filters.specialties!.some(s => a.specialties.includes(s))
          )
        }
        if (filters.sortBy === 'rating')    results.sort((a, b) => b.rating - a.rating)
        if (filters.sortBy === 'price_asc') results.sort((a, b) => a.pricePerMin - b.pricePerMin)
        return { items: results, total: results.length, page: 1, pageSize: 20, hasMore: false }
      }
    },
    staleTime: 1000 * 60 * 5,
  })
}

// ─── Single astrologer detail ─────────────────────────────────────────────────
export function useAstrologer(id: string) {
  return useQuery({
    queryKey: queryKeys.astrologer(id),
    queryFn: async () => {
      try {
        return await get<Astrologer>(ENDPOINTS.astrologers.detail(id))
      } catch {
        return MOCK_ASTROLOGERS.find(a => a.id === id) ?? MOCK_ASTROLOGERS[0]
      }
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 10,
  })
}

// ─── Featured astrologers for homepage ────────────────────────────────────────
export function useFeaturedAstrologers() {
  return useQuery({
    queryKey: queryKeys.featuredAstrologers(),
    queryFn: async () => {
      try {
        return await get<Astrologer[]>(ENDPOINTS.astrologers.featured)
      } catch {
        return MOCK_ASTROLOGERS.filter(a => a.isFeatured)
      }
    },
    staleTime: 1000 * 60 * 10,
  })
}

// ─── Reviews ──────────────────────────────────────────────────────────────────
export function useAstrologerReviews(astrologerId: string) {
  return useQuery({
    queryKey: queryKeys.reviews(astrologerId),
    queryFn: async () => {
      try {
        return await get<Review[]>(ENDPOINTS.astrologers.reviews(astrologerId))
      } catch {
        return [] as Review[]
      }
    },
    enabled: !!astrologerId,
  })
}

// ─── Availability ─────────────────────────────────────────────────────────────
export function useAstrologerAvailability(astrologerId: string, date?: string) {
  return useQuery({
    queryKey: queryKeys.availability(astrologerId, date),
    queryFn: async () => {
      try {
        return await get<AvailabilitySlot[]>(ENDPOINTS.astrologers.availability(astrologerId), { date } as Record<string, unknown>)
      } catch {
        return [] as AvailabilitySlot[]
      }
    },
    enabled: !!astrologerId,
    staleTime: 1000 * 60 * 2,
  })
}
