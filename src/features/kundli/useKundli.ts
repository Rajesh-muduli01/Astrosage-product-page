import { useQuery, useMutation } from '@tanstack/react-query'
import { post, get } from '../../shared/api/client'
import { ENDPOINTS } from '../../shared/api/endpoints'
import { queryKeys } from '../../shared/api/queryKeys'
import type { Kundli, BirthData, Compatibility } from '../../shared/types'

// ─── Calculate kundli from birth data ────────────────────────────────────────
export function useCalculateKundli() {
  return useMutation({
    mutationFn: (data: BirthData) =>
      post<Kundli>(ENDPOINTS.ephemeris.kundli, data),
  })
}

// ─── Fetch saved kundli for logged-in user ────────────────────────────────────
export function useMyKundli(userId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.kundli(userId ?? ''),
    queryFn:  () => get<Kundli>(`/kundli/user/${userId}`),
    enabled:  !!userId,
    staleTime: 1000 * 60 * 60 * 24, // 24h — natal charts never change
  })
}

// ─── Calculate compatibility (matchmaking) ────────────────────────────────────
export function useCompatibility() {
  return useMutation({
    mutationFn: (params: { person1: BirthData; person2: BirthData }) =>
      post<Compatibility>(ENDPOINTS.ephemeris.compatibility, params),
  })
}
