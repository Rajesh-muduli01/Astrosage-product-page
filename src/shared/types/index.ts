// ─── Auth ────────────────────────────────────────────────────────────────────

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  role: 'user' | 'astrologer' | 'admin'
  avatarUrl?: string
  birthData?: BirthData
  walletBalance: number
  createdAt: string
}

export interface BirthData {
  name: string
  dob: string       // ISO date "1996-08-14"
  tob: string       // "04:32"
  place: string
  lat: number
  lng: number
  timezone: string
}

export interface AuthPayload {
  accessToken: string
  refreshToken: string
  user: User
}

// ─── Ephemeris ───────────────────────────────────────────────────────────────

export interface Planet {
  name: string
  symbol: string
  sign: string
  signSymbol: string
  nakshatra: string
  house: number
  degree: number
  isRetrograde: boolean
}

export interface Kundli {
  lagna: string
  moonSign: string
  sunSign: string
  nakshatra: string
  planets: Planet[]
  dashas: DashaPeriod[]
  doshas: Dosha[]
  chartHtml?: string
}

export interface DashaPeriod {
  planet: string
  startDate: string
  endDate: string
  isActive: boolean
  antardashas: AntarDasha[]
}

export interface AntarDasha {
  planet: string
  startDate: string
  endDate: string
  isActive: boolean
}

export interface Dosha {
  name: string
  present: boolean
  severity: 'none' | 'mild' | 'moderate' | 'severe'
  remedy?: string
}

export interface Panchang {
  date: string
  tithi: string
  tithiEnd: string
  nakshatra: string
  nakshatraEnd: string
  yoga: string
  yogaEnd: string
  karana: string
  vara: string
  sunrise: string
  sunset: string
  moonrise: string
  auspicious: MuhuratEntry[]
  inauspicious: MuhuratEntry[]
  choghadiya: ChoghadiyaSlot[]
}

export interface MuhuratEntry {
  name: string
  start: string
  end: string
}

export interface ChoghadiyaSlot {
  name: string
  start: string
  end: string
  quality: 'good' | 'bad' | 'neutral'
}

export interface Compatibility {
  gunaScore: number
  maxScore: 36
  verdict: string
  kootas: KootaResult[]
  doshas: Dosha[]
}

export interface KootaResult {
  name: string
  governs: string
  scored: number
  max: number
}

// ─── Astrologers ─────────────────────────────────────────────────────────────

export interface Astrologer {
  id: string
  name: string
  initials: string
  bio: string
  specialties: string[]
  languages: string[]
  experience: number
  rating: number
  reviewCount: number
  consultationCount: number
  pricePerMin: number
  status: 'online' | 'in_session' | 'offline'
  isFeatured: boolean
  badges: string[]
  avatarUrl?: string
  avatarColor: string
}

export interface Review {
  id: string
  userId: string
  userName: string
  userSign: string
  rating: number
  text: string
  createdAt: string
}

export interface AvailabilitySlot {
  date: string
  startTime: string
  endTime: string
  isBooked: boolean
}

// ─── Consultation ─────────────────────────────────────────────────────────────

export type SessionType = 'chat' | 'call' | 'video'
export type SessionStatus = 'requested' | 'accepted' | 'active' | 'ended' | 'disputed'

export interface ConsultationSession {
  id: string
  userId: string
  astrologerId: string
  astrologer: Astrologer
  type: SessionType
  status: SessionStatus
  startedAt?: string
  endedAt?: string
  durationSeconds: number
  billedAmount: number
  pricePerMin: number
  transcript?: SessionMessage[]
}

export interface SessionMessage {
  id: string
  senderId: string
  senderRole: 'user' | 'astrologer'
  content: string
  timestamp: string
}

// ─── Live ─────────────────────────────────────────────────────────────────────

export interface LiveStream {
  id: string
  astrologerId: string
  astrologer: Astrologer
  title: string
  topic: string
  language: string
  viewerCount: number
  isActive: boolean
  playbackUrl: string
  thumbnailUrl?: string
  startedAt: string
}

export interface StreamSchedule {
  id: string
  astrologerId: string
  astrologer: Astrologer
  title: string
  scheduledAt: string
  durationMins: number
}

export interface Gift {
  id: string
  name: string
  emoji: string
  price: number
}

// ─── Commerce ─────────────────────────────────────────────────────────────────

export type ProductCategory = 'gemstone' | 'rudraksha' | 'yantra' | 'mala' | 'report' | 'puja'

export interface Product {
  id: string
  name: string
  subtitle: string
  description: string
  price: number
  salePrice?: number
  category: ProductCategory
  planet?: string
  rating: number
  reviewCount: number
  inStock: boolean
  isBestseller: boolean
  isCertified: boolean
  imageStyle: string  // CSS background for the visual placeholder
  badge?: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Order {
  id: string
  items: CartItem[]
  subtotal: number
  discount: number
  total: number
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled'
  trackingNumber?: string
  createdAt: string
}

// ─── AI Chat ─────────────────────────────────────────────────────────────────

export interface AiMessage {
  id: string
  role: 'user' | 'ai'
  content: string
  timestamp: string
}

export interface AiConversation {
  id: string
  userId: string
  messages: AiMessage[]
  createdAt: string
}

// ─── Horoscope ────────────────────────────────────────────────────────────────

export type ZodiacSign =
  | 'aries' | 'taurus' | 'gemini' | 'cancer'
  | 'leo' | 'virgo' | 'libra' | 'scorpio'
  | 'sagittarius' | 'capricorn' | 'aquarius' | 'pisces'

export type HoroscopePeriod = 'today' | 'tomorrow' | 'weekly' | 'monthly' | 'yearly'

export interface HoroscopeReading {
  sign: ZodiacSign
  period: HoroscopePeriod
  date: string
  quote: string
  body: string[]
  metrics: { label: string; score: number; text: string }[]
  lucky: { color: string; number: number; direction: string; time: string }
  compatibility: { sign: ZodiacSign; description: string }
}

// ─── Shared ───────────────────────────────────────────────────────────────────

export interface ApiError {
  message: string
  code?: string
  status?: number
}

export interface PaginatedResult<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}
