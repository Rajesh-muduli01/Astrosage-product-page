import { useState, useEffect, useRef, useCallback } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { get, post } from '../../shared/api/client'
import { ENDPOINTS } from '../../shared/api/endpoints'
import { queryKeys } from '../../shared/api/queryKeys'
import type { LiveStream, StreamSchedule, SessionMessage } from '../../shared/types'

// ─── Active streams ───────────────────────────────────────────────────────────
export function useLiveStreams() {
  return useQuery({
    queryKey: queryKeys.liveStreams(),
    queryFn: () => get<LiveStream[]>(ENDPOINTS.live.activeStreams),
    refetchInterval: 30_000, // refresh viewer counts every 30s
    staleTime: 15_000,
  })
}

// ─── Stream detail ────────────────────────────────────────────────────────────
export function useLiveStream(id: string) {
  return useQuery({
    queryKey: queryKeys.liveStream(id),
    queryFn: () => get<LiveStream>(ENDPOINTS.live.streamDetail(id)),
    enabled: !!id,
    refetchInterval: 15_000,
  })
}

// ─── Upcoming schedule ────────────────────────────────────────────────────────
export function useLiveSchedule() {
  return useQuery({
    queryKey: queryKeys.liveSchedule(),
    queryFn: () => get<StreamSchedule[]>(ENDPOINTS.live.schedule),
    staleTime: 1000 * 60 * 5,
  })
}

// ─── Real-time chat for a stream (WebSocket) ──────────────────────────────────
export function useStreamChat(streamId: string | null) {
  const [messages,  setMessages]  = useState<SessionMessage[]>([])
  const [viewerCount, setViewerCount] = useState(0)
  const wsRef = useRef<WebSocket | null>(null)

  useEffect(() => {
    if (!streamId) return
    const token = localStorage.getItem('access_token') ?? ''
    const ws = new WebSocket(
      `${import.meta.env.VITE_WS_URL ?? 'ws://localhost:4001'}/ws/live/${streamId}?token=${token}`
    )
    wsRef.current = ws

    ws.onmessage = (evt) => {
      try {
        const payload = JSON.parse(evt.data)
        if (payload.type === 'chat_message') {
          setMessages(m => [...m.slice(-199), payload.message]) // keep last 200
        } else if (payload.type === 'viewer_count') {
          setViewerCount(payload.count)
        }
      } catch { /* ignore */ }
    }

    return () => ws.close()
  }, [streamId])

  const sendChat = useCallback((content: string) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: 'chat', content }))
    }
  }, [])

  return { messages, viewerCount, sendChat }
}

// ─── Send gift ────────────────────────────────────────────────────────────────
export function useSendGift(streamId: string) {
  return useMutation({
    mutationFn: (params: { giftId: string; quantity: number }) =>
      post(ENDPOINTS.live.sendGift(streamId), params),
  })
}
