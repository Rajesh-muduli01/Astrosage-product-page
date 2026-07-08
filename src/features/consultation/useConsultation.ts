import { useState, useEffect, useRef, useCallback } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { post, get } from '../../shared/api/client'
import { ENDPOINTS } from '../../shared/api/endpoints'
import { queryKeys } from '../../shared/api/queryKeys'
import type { ConsultationSession, SessionMessage, SessionType } from '../../shared/types'

// ─── Consultation history ─────────────────────────────────────────────────────
export function useConsultationHistory() {
  return useQuery({
    queryKey: queryKeys.consultations(),
    queryFn: () => get<ConsultationSession[]>(ENDPOINTS.consultation.history),
    staleTime: 1000 * 60,
  })
}

// ─── Request new session ─────────────────────────────────────────────────────
export function useRequestConsultation() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (params: { astrologerId: string; type: SessionType }) =>
      post<ConsultationSession>(ENDPOINTS.consultation.request, params),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.consultations() }),
  })
}

// ─── Active chat session (WebSocket) ──────────────────────────────────────────
export function useChatSession(sessionId: string | null) {
  const [messages,  setMessages]  = useState<SessionMessage[]>([])
  const [connected, setConnected] = useState(false)
  const [elapsed,   setElapsed]   = useState(0)  // seconds
  const wsRef    = useRef<WebSocket | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const connect = useCallback(() => {
    if (!sessionId) return
    const token = localStorage.getItem('access_token')
    const url   = `${import.meta.env.VITE_WS_URL ?? 'ws://localhost:4001'}/ws/consultation/${sessionId}?token=${token}`
    const ws    = new WebSocket(url)
    wsRef.current = ws

    ws.onopen  = () => {
      setConnected(true)
      timerRef.current = setInterval(() => setElapsed(n => n + 1), 1000)
    }
    ws.onclose = () => {
      setConnected(false)
      if (timerRef.current) clearInterval(timerRef.current)
    }
    ws.onmessage = (evt) => {
      try {
        const msg: SessionMessage = JSON.parse(evt.data)
        setMessages(m => [...m, msg])
      } catch { /* ignore malformed */ }
    }
  }, [sessionId])

  const disconnect = useCallback(() => {
    wsRef.current?.close()
    if (timerRef.current) clearInterval(timerRef.current)
  }, [])

  const sendMessage = useCallback((content: string) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: 'message', content }))
    }
  }, [])

  useEffect(() => {
    connect()
    return disconnect
  }, [connect, disconnect])

  const elapsedFormatted = `${String(Math.floor(elapsed / 60)).padStart(2,'0')}:${String(elapsed % 60).padStart(2,'0')}`

  return { messages, connected, elapsed, elapsedFormatted, sendMessage, disconnect }
}

// ─── End session ──────────────────────────────────────────────────────────────
export function useEndSession() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (sessionId: string) =>
      post<ConsultationSession>(ENDPOINTS.consultation.end(sessionId)),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.consultations() }),
  })
}
