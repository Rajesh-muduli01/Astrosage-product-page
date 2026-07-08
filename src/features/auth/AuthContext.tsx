import {
  createContext, useContext, useState, useEffect, useCallback,
  type ReactNode,
} from 'react'
import { post, get } from '../../shared/api/client'
import { ENDPOINTS } from '../../shared/api/endpoints'
import type { User, AuthPayload, BirthData } from '../../shared/types'

// ─── Types ───────────────────────────────────────────────────────────────────

interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

interface AuthContextValue extends AuthState {
  login:        (email: string, password: string) => Promise<void>
  loginPhone:   (phone: string, otp: string)      => Promise<void>
  register:     (payload: RegisterPayload)         => Promise<void>
  logout:       ()                                 => void
  updateUser:   (updates: Partial<User>)           => void
  saveBirthData:(data: BirthData)                  => Promise<void>
}

interface RegisterPayload {
  name: string
  email: string
  password: string
  phone?: string
}

// ─── Context ─────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
  })

  // Rehydrate session on mount
  useEffect(() => {
    const token = localStorage.getItem('access_token')
    if (!token) {
      setState(s => ({ ...s, isLoading: false }))
      return
    }
    get<User>(ENDPOINTS.auth.me)
      .then(user => setState({ user, isAuthenticated: true, isLoading: false }))
      .catch(() => {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        setState({ user: null, isAuthenticated: false, isLoading: false })
      })
  }, [])

  const setTokens = (payload: AuthPayload) => {
    localStorage.setItem('access_token',  payload.accessToken)
    localStorage.setItem('refresh_token', payload.refreshToken)
    setState({ user: payload.user, isAuthenticated: true, isLoading: false })
  }

  const login = useCallback(async (email: string, password: string) => {
    const payload = await post<AuthPayload>(ENDPOINTS.auth.login, { email, password })
    setTokens(payload)
  }, [])

  const loginPhone = useCallback(async (phone: string, otp: string) => {
    const payload = await post<AuthPayload>(ENDPOINTS.auth.otpVerify, { phone, otp })
    setTokens(payload)
  }, [])

  const register = useCallback(async (data: RegisterPayload) => {
    const payload = await post<AuthPayload>(ENDPOINTS.auth.register, data)
    setTokens(payload)
  }, [])

  const logout = useCallback(() => {
    post(ENDPOINTS.auth.logout).catch(() => {})
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    setState({ user: null, isAuthenticated: false, isLoading: false })
  }, [])

  const updateUser = useCallback((updates: Partial<User>) => {
    setState(s => ({ ...s, user: s.user ? { ...s.user, ...updates } : null }))
  }, [])

  const saveBirthData = useCallback(async (data: BirthData) => {
    const updated = await post<User>('/auth/birth-data', data)
    setState(s => ({ ...s, user: updated }))
  }, [])

  return (
    <AuthContext.Provider value={{ ...state, login, loginPhone, register, logout, updateUser, saveBirthData }}>
      {children}
    </AuthContext.Provider>
  )
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
