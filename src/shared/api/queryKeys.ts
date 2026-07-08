// ─── React Query key factory ─────────────────────────────────────────────────
// Centralised keys ensure consistent cache invalidation across the app.

export const queryKeys = {
  // Auth
  me: () => ['auth', 'me'] as const,

  // Kundli
  kundli:        (userId: string)                  => ['kundli', userId] as const,
  kundliCalc:    (params: object)                  => ['kundli', 'calc', params] as const,
  compatibility: (params: object)                  => ['compatibility', params] as const,

  // Panchang
  panchang:      (date: string, cityId: string)    => ['panchang', date, cityId] as const,
  transits:      (date: string)                    => ['transits', date] as const,

  // Horoscope
  horoscope:     (sign: string, period: string)    => ['horoscope', sign, period] as const,
  allHoroscopes: (period: string)                  => ['horoscope', 'all', period] as const,

  // Astrologers
  astrologers:   (filters?: object)               => ['astrologers', filters] as const,
  astrologer:    (id: string)                      => ['astrologer', id] as const,
  availability:  (id: string, date?: string)       => ['availability', id, date] as const,
  reviews:       (id: string)                      => ['reviews', id] as const,
  featuredAstrologers: ()                          => ['astrologers', 'featured'] as const,

  // Consultation
  consultations: ()                                => ['consultations'] as const,
  consultation:  (id: string)                      => ['consultation', id] as const,

  // Live
  liveStreams:   ()                                => ['live', 'streams'] as const,
  liveStream:    (id: string)                      => ['live', 'stream', id] as const,
  liveSchedule:  ()                                => ['live', 'schedule'] as const,

  // Commerce
  products:      (category?: string)               => ['products', category] as const,
  product:       (id: string)                      => ['product', id] as const,
  orders:        ()                                => ['orders'] as const,
  order:         (id: string)                      => ['order', id] as const,

  // AI
  aiHistory:     (userId: string)                  => ['ai', 'history', userId] as const,

  // Notifications
  notifications: ()                                => ['notifications'] as const,
} as const
