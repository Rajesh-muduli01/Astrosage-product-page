import { useState, useRef, useCallback } from 'react'
import type { AiMessage } from '../../shared/types'

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000'

// ─── AI Chat with SSE streaming ───────────────────────────────────────────────
export function useAIChat(initialMessages: AiMessage[] = []) {
  const [messages,  setMessages]  = useState<AiMessage[]>(initialMessages)
  const [streaming, setStreaming] = useState(false)
  const [error,     setError]     = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const send = useCallback(async (content: string) => {
    if (!content.trim() || streaming) return

    // Add user message immediately
    const userMsg: AiMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    }
    setMessages(m => [...m, userMsg])
    setStreaming(true)
    setError(null)

    // Placeholder AI message that we'll fill token by token
    const aiId = (Date.now() + 1).toString()
    const aiMsg: AiMessage = { id: aiId, role: 'ai', content: '', timestamp: new Date().toISOString() }
    setMessages(m => [...m, aiMsg])

    abortRef.current = new AbortController()

    try {
      const token = localStorage.getItem('access_token')
      const res = await fetch(`${BASE_URL}/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ message: content, history: messages.slice(-10) }),
        signal: abortRef.current.signal,
      })

      if (!res.ok) throw new Error(`AI service error: ${res.status}`)

      const reader = res.body?.getReader()
      const decoder = new TextDecoder()

      if (!reader) throw new Error('No response body')

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value, { stream: true })
        // SSE format: "data: <token>\n\n"
        for (const line of chunk.split('\n')) {
          if (line.startsWith('data: ')) {
            const token = line.slice(6)
            if (token === '[DONE]') break
            setMessages(m => m.map(msg =>
              msg.id === aiId ? { ...msg, content: msg.content + token } : msg
            ))
          }
        }
      }
    } catch (err: unknown) {
      if ((err as Error).name === 'AbortError') return
      // Graceful fallback response if backend unavailable
      const fallback = "The celestial pattern around your question is clear\u2026 Saturn\u2019s discipline meets Mercury\u2019s clarity this week. Proceed with intention, not urgency."
      setMessages(m => m.map(msg =>
        msg.id === aiId ? { ...msg, content: fallback } : msg
      ))
      setError(null) // don't surface the error — use the fallback
    } finally {
      setStreaming(false)
    }
  }, [messages, streaming])

  const stopStreaming = useCallback(() => {
    abortRef.current?.abort()
    setStreaming(false)
  }, [])

  const clearHistory = useCallback(() => setMessages([]), [])

  return { messages, streaming, error, send, stopStreaming, clearHistory }
}
