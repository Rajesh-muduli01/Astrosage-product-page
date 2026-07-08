// ─── All API endpoint paths in one place ────────────────────────────────────
// Changing a path here propagates everywhere — no string hunting.

export const ENDPOINTS = {
  // Auth
  auth: {
    register:       '/auth/register',
    login:          '/auth/login',
    logout:         '/auth/logout',
    refresh:        '/auth/refresh',
    otpSend:        '/auth/otp/send',
    otpVerify:      '/auth/otp/verify',
    google:         '/auth/google',
    apple:          '/auth/apple',
    me:             '/auth/me',
  },

  // Ephemeris
  ephemeris: {
    kundli:         '/ephemeris/kundli',
    panchang:       (date: string, lat: number, lng: number) =>
                      `/ephemeris/panchang/${date}/${lat}/${lng}`,
    transits:       (date: string) => `/ephemeris/transits/${date}`,
    compatibility:  '/ephemeris/compatibility',
    dasha:          '/ephemeris/dasha',
  },

  // Horoscope (CMS-backed)
  horoscope: {
    reading:        (sign: string, period: string) =>
                      `/horoscope/${sign}/${period}`,
    allSigns:       (period: string) => `/horoscope/all/${period}`,
  },

  // Astrologers
  astrologers: {
    list:           '/astrologers',
    detail:         (id: string) => `/astrologers/${id}`,
    search:         '/astrologers/search',
    availability:   (id: string) => `/astrologers/${id}/availability`,
    reviews:        (id: string) => `/astrologers/${id}/reviews`,
    featured:       '/astrologers/featured',
  },

  // Consultation
  consultation: {
    request:        '/consultation/request',
    accept:         (id: string) => `/consultation/${id}/accept`,
    end:            (id: string) => `/consultation/${id}/end`,
    history:        '/consultation/history',
    detail:         (id: string) => `/consultation/${id}`,
    dispute:        (id: string) => `/consultation/${id}/dispute`,
  },

  // Live
  live: {
    activeStreams:  '/live/streams',
    streamDetail:  (id: string) => `/live/streams/${id}`,
    schedule:      '/live/schedule',
    sendGift:      (streamId: string) => `/live/streams/${streamId}/gift`,
  },

  // AI
  ai: {
    chat:           '/ai/chat',           // POST, returns SSE stream
    history:        '/ai/history',
    clearHistory:   '/ai/history/clear',
  },

  // Commerce
  commerce: {
    products:       '/commerce/products',
    product:        (id: string) => `/commerce/products/${id}`,
    orders:         '/commerce/orders',
    createOrder:    '/commerce/orders/create',
    orderDetail:    (id: string) => `/commerce/orders/${id}`,
    discountCheck:  '/commerce/discount/validate',
  },

  // Panchang (convenience alias pointing to ephemeris)
  panchang: {
    today:          '/ephemeris/panchang/today',
    byDate:         (date: string, cityId: string) =>
                      `/ephemeris/panchang/${date}?cityId=${cityId}`,
  },

  // Notifications
  notifications: {
    list:           '/notifications',
    markRead:       (id: string) => `/notifications/${id}/read`,
    preferences:    '/notifications/preferences',
  },
} as const
