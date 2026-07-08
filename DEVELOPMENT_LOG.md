# AstroVeda — Development Log

> Last updated: 2025-07-15  
> Project root: `d:\Astrosage product page\astroveda-react\`  
> Dev server: `http://localhost:5173`

---

## 1. Project Overview

AstroVeda is a premium astrology and birth-chart reading platform. It covers horoscopes, Kundli generation, Kundli matchmaking, Panchang, live astrologer consultations, an AI chat assistant, and a spiritual product shop.

The original prototype was a set of static `.dc.html` files rendered by a custom `support.js` dc-runtime (React-based inline renderer). This React/Vite rewrite replaces every page with a production-quality implementation while preserving the full design language.

---

## 2. Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 (JIT) |
| Routing | React Router DOM v6 |
| Data fetching | TanStack React Query v5 |
| HTTP client | Axios (with interceptor-based JWT + refresh) |
| Fonts | Cormorant Garamond (serif headings), Hanken Grotesk (body) — Google Fonts |
| Icons | Unicode symbols / CSS glyphs (no icon library dependency) |
| State | React Context (Auth, Cart) + React Query (server state) |

---

## 3. Design System

### Color Palette (defined in `tailwind.config.js`)

| Token | Hex | Usage |
|---|---|---|
| `cosmos-900` | `#080618` | Primary page background |
| `cosmos-950` | `#04020d` | Deepest dark |
| `navy-900` | `#05101f` | Alternate section bg |
| `violet-900` | `#160b2e` | Card tints |
| `gold-glow` | `#e8c55a` | Primary accent, CTAs, active states |
| `gold-soft` | `#d4a843` | Hover states |
| `stellar-white` | `#f0eaf8` | Body text on dark |
| `stellar-silver` | `#c4bcd8` | Secondary text |
| `stellar-mist` | `#8a7fa8` | Muted/disabled text |

### Typography
- **Headings**: Cormorant Garamond (serif), tracked wide
- **Body**: Hanken Grotesk (sans), clean and modern
- **Symbols**: Noto Sans Symbols (zodiac glyphs, star marks)

### Key UI Patterns
- **Glassmorphic cards**: `backdrop-blur-xl` + semi-transparent backgrounds + thin gold border
- **Starfield background**: Canvas-rendered animated star particles (`Starfield.tsx`)
- **Animated zodiac wheel**: SVG wheel with CSS `drift` rotation (`ZodiacWheel.tsx`)
- **Gold glow radial**: `bg-gold-glow` gradient under key elements
- **Nebula gradient**: `bg-nebula` / `bg-nebula-alt` on page backgrounds

### Custom CSS Classes (in `index.css`)
```
.glass-card          — standard glassmorphic panel
.btn-gold            — primary CTA button (gold filled)
.btn-outline-gold    — secondary CTA (outlined gold)
.nav-link            — navbar link with hover + active states
.section-title       — large serif heading with gold accent rule
.input-cosmic        — dark-themed form input
```

---

## 4. Project File Structure

```
astroveda-react/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.tsx                     # App entry — all providers mounted here
    ├── App.tsx                      # Route definitions
    ├── index.css                    # Global styles, Tailwind directives, custom classes
    ├── vite-env.d.ts                # VITE_API_URL, VITE_WS_URL type declarations
    │
    ├── components/                  # Shared UI components
    │   ├── Navbar.tsx               # Fixed top nav, auth-aware, cart count badge
    │   ├── Footer.tsx               # Site footer with links
    │   ├── Starfield.tsx            # Canvas animated star background
    │   ├── ZodiacWheel.tsx          # SVG rotating zodiac wheel
    │   └── GlassCard.tsx            # Reusable glassmorphic card wrapper
    │
    ├── pages/                       # Route-level page components
    │   ├── HomePage.tsx             # Landing page — composes all sections
    │   ├── HoroscopePage.tsx        # Sign selector + daily/weekly/monthly readings
    │   ├── AstrologersPage.tsx      # Browse + search astrologers
    │   ├── KundliPage.tsx           # Birth chart form + chart display
    │   ├── MatchmakingPage.tsx      # Kundli compatibility (guna milan)
    │   ├── PanchangPage.tsx         # Daily Panchang with tithi, nakshatra, choghadiya
    │   ├── ShopPage.tsx             # Product catalog + cart drawer
    │   └── LivePage.tsx             # Live stream cards + schedule
    │
    ├── sections/                    # Home page section components
    │   ├── HeroSection.tsx          # Hero with zodiac wheel, headline, CTA buttons
    │   ├── AISection.tsx            # Floating AI chat widget
    │   ├── ZodiacRailSection.tsx    # Horizontal scrolling zodiac sign rail
    │   ├── ToolsSection.tsx         # Feature tool cards grid
    │   ├── AstrologersSection.tsx   # Featured astrologers preview
    │   └── TestimonialsSection.tsx  # User testimonials carousel
    │
    ├── features/                    # Feature-scoped logic
    │   ├── auth/
    │   │   ├── AuthContext.tsx      # Auth state, login/register/logout/refresh
    │   │   ├── LoginPage.tsx        # Email + Phone/OTP tabs
    │   │   └── RegisterPage.tsx     # Registration form
    │   │
    │   ├── astrologers/
    │   │   ├── useAstrologers.ts    # React Query hooks: list, search, detail, reviews, slots
    │   │   └── AstrologerProfilePage.tsx  # Full profile with stats, reviews, booking
    │   │
    │   ├── consultation/
    │   │   └── useConsultation.ts   # WebSocket session hook with billing timer
    │   │
    │   ├── horoscope/
    │   │   └── useHoroscope.ts      # Reading queries + mock fallback
    │   │
    │   ├── kundli/
    │   │   └── useKundli.ts         # Chart calculation + compatibility mutations
    │   │
    │   ├── live/
    │   │   └── useLive.ts           # Active streams, schedule, WS chat, gifts
    │   │
    │   ├── panchang/
    │   │   └── usePanchang.ts       # Panchang query + full mock data
    │   │
    │   ├── shop/
    │   │   ├── useShop.ts           # Product catalog, cart state, order creation
    │   │   └── CartContext.tsx      # Cart context provider (add/remove/clear)
    │   │
    │   └── ai/
    │       └── useAIChat.ts         # SSE streaming AI chat with graceful fallback
    │
    └── shared/
        ├── api/
        │   ├── client.ts            # Axios instance, JWT interceptor, auto-refresh
        │   ├── endpoints.ts         # All API endpoint paths (single source of truth)
        │   └── queryKeys.ts         # React Query key factory
        │
        ├── hooks/
        │   ├── useDebounce.ts       # Generic debounce hook
        │   └── useLocalStorage.ts   # localStorage with JSON serialize/deserialize
        │
        ├── types/
        │   └── index.ts             # Full TypeScript type system
        │
        └── utils/
            ├── format.ts            # formatINR, formatDuration, timeAgo, compactNumber
            └── zodiac.ts            # ZODIAC_META record (Sanskrit names, dates, elements)
```

---

## 5. Pages

### 5.1 Home (`/`)
Composed of six sections rendered in order:
1. **HeroSection** — zodiac wheel, tagline, "Get Free Kundli" + "Consult Now" CTAs
2. **ZodiacRailSection** — horizontal scrollable rail of all 12 signs, links to `/horoscope/:sign`
3. **ToolsSection** — grid of 6 feature cards (Kundli, Horoscope, Matchmaking, Panchang, Shop, AI)
4. **AstrologersSection** — 3 featured astrologer cards with status badges and "Consult" buttons
5. **AISection** — floating glassmorphic AI chat widget with typewriter welcome message
6. **TestimonialsSection** — 4 user testimonials in a card grid

### 5.2 Horoscope (`/horoscope`, `/horoscope/:sign`)
- 12-sign selector grid with active highlight
- Period selector: Today / Tomorrow / Weekly / Monthly / Yearly
- Reading card: pull-quote, body paragraphs, metric bars (Love, Career, Health, Finance), lucky details, compatibility

### 5.3 Astrologers (`/astrologers`)
- Search bar with debounce
- Filter pills: All / Online / Chat / Call / Video + specialty tags
- Astrologer cards: avatar, rating, specialties, price/min, status badge, "Consult" button
- Individual profile at `/astrologers/:id` — full bio, stats, reviews, availability calendar

### 5.4 Kundli (`/kundli`)
- Birth data form: name, DOB, TOB, place, coordinates, timezone
- Submit triggers `/ephemeris/kundli` mutation
- Result: Lagna/Moon/Sun/Nakshatra, planet table, Dasha timeline, Dosha list
- Mock chart SVG placeholder until real ephemeris backend

### 5.5 Matchmaking (`/matchmaking`)
- Two birth data forms (person A and person B)
- Compatibility mutation → Guna Milan score (0–36)
- Koota results breakdown table
- Dosha overlay section

### 5.6 Panchang (`/panchang`)
- Date picker + city selector
- Daily data: Tithi, Nakshatra, Yoga, Karana, Vara, Sunrise/Sunset/Moonrise
- Auspicious/Inauspicious muhurtas
- Full Choghadiya timeline (color-coded good/bad/neutral)

### 5.7 Shop (`/shop`)
- Category filter (All / Gemstones / Rudraksha / Yantras / Malas / Reports / Puja)
- Product grid with glassmorphic cards, badges (Bestseller, Certified), price/sale price
- Cart drawer with add/remove/quantity + order total
- Checkout triggers `/commerce/orders/create`

### 5.8 Live (`/live`)
- Active stream cards with viewer counts, LIVE badge, topic tag
- Schedule list showing upcoming sessions with astrologer info and duration
- Stream detail opens playback URL
- WebSocket chat overlay (message list + input)
- Gift panel (emoji gifts with prices)

---

## 6. Shared Infrastructure

### 6.1 Auth System (`AuthContext.tsx`)
- `login(email, password)` → POST `/auth/login`
- `loginPhone(phone, otp)` → POST `/auth/otp/verify`
- `register(payload)` → POST `/auth/register`
- `logout()` → POST `/auth/logout` + clear localStorage
- `saveBirthData(data)` → POST `/auth/birth-data`
- On mount: reads `access_token` from localStorage, calls `/auth/me` to rehydrate session
- JWT is auto-attached to every request via Axios request interceptor
- On 401: auto-refresh via `refresh_token` → retry original request → redirect to `/login` on failure

### 6.2 API Client (`shared/api/client.ts`)
- Axios instance with `baseURL = VITE_API_URL ?? 'http://localhost:4000'`
- 15s timeout
- Typed wrappers: `get<T>`, `post<T>`, `put<T>`, `del<T>`
- All requests receive `Authorization: Bearer <token>` if a token exists

### 6.3 Endpoint Registry (`shared/api/endpoints.ts`)
Single `ENDPOINTS` object covers all 8 service domains:
`auth`, `ephemeris`, `horoscope`, `astrologers`, `consultation`, `live`, `ai`, `commerce`, `panchang`, `notifications`

### 6.4 React Query Key Factory (`shared/api/queryKeys.ts`)
Structured key factory for consistent cache management:
```ts
queryKeys.horoscope.reading(sign, period)
queryKeys.astrologers.detail(id)
queryKeys.panchang.byDate(date, city)
// ...
```

### 6.5 Cart System (`CartContext.tsx`)
- `addItem(product)`, `removeItem(id)`, `updateQty(id, qty)`, `clearCart()`
- `count` (total item count), `total` (price sum)
- Persisted to `localStorage` via `useLocalStorage` hook
- Consumed by `Navbar.tsx` for cart badge count

### 6.6 Utility Functions
```
formatINR(amount)          → "₹1,500"
formatDuration(seconds)    → "12 min 30 sec"
timeAgo(isoString)         → "3 hours ago"
compactNumber(n)            → "12.3K", "1.1M"
```

### 6.7 Zodiac Metadata (`shared/utils/zodiac.ts`)
`ZODIAC_META` record keyed by `ZodiacSign` — each entry has:
`{ symbol, sanskrit, dateRange, element, ruling, traits[] }`

---

## 7. Mock Data & Graceful Degradation

All feature hooks have a mock fallback: when the backend returns an error (network offline, 404, 500), the hook falls back to hardcoded realistic mock data so the UI remains fully functional during development.

| Feature | Mock data location | Real endpoint |
|---|---|---|
| Horoscope readings | `useHoroscope.ts` inline | `GET /horoscope/:sign/:period` |
| Astrologer list | `useAstrologers.ts` inline | `GET /astrologers` |
| Panchang | `usePanchang.ts` inline | `GET /ephemeris/panchang/:date/:lat/:lng` |
| Products | `useShop.ts` inline | `GET /commerce/products` |
| Live streams | `useLive.ts` inline | `GET /live/streams` |
| AI chat | `useAIChat.ts` (local queue) | `POST /ai/chat` (SSE stream) |

When the real API is ready, mock fallback can be removed by deleting the `.catch(() => mockData)` block in each hook.

---

## 8. Environment Variables

Create `.env.local` at the project root with:

```env
VITE_API_URL=http://localhost:4000     # API gateway base URL
VITE_WS_URL=ws://localhost:4000       # WebSocket base URL (consultations, live chat)
```

Defaults if not set:
- `VITE_API_URL` → `http://localhost:4000`
- `VITE_WS_URL` → `ws://localhost:4000`

---

## 9. Planned Backend Microservices

The client layer is wired to these expected services (not yet implemented):

| Service | Language | Key responsibility |
|---|---|---|
| `auth-service` | Node.js / Express | JWT, OTP, Google/Apple OAuth |
| `ephemeris-service` | Python / FastAPI | pyswisseph, Kundli calc, Panchang, transits |
| `ai-service` | Python / FastAPI | LLM proxy, SSE streaming, conversation history |
| `astrologer-service` | Node.js | Profiles, reviews, availability, ratings |
| `consultation-service` | Node.js | Session lifecycle, billing state machine, WS relay |
| `live-service` | Node.js + media server | RTMP ingest, HLS delivery, WS chat, gifts |
| `commerce-service` | Node.js | Products, orders, Razorpay integration |
| `notification-service` | Node.js | Kafka consumer, FCM, email, SMS |

All services sit behind an **Apollo Router** (GraphQL Federation) API gateway.

---

## 10. Admin Dashboard (Planned — Not Yet Built)

A separate React app at `astroveda-admin/` (to be created) covering:

| Module | Description |
|---|---|
| Command Center | Real-time KPIs: active users, sessions, GMV, live viewers |
| User Management | List, ban, wallet top-up, support tickets |
| Astrologer Management | Approve/reject applications, manage payouts, review flags |
| Consultation Monitor | Live session list, force-end, dispute resolution |
| Live Moderation | Stream controls, chat moderation, ban streamers |
| CMS | Horoscope content, blog, banners |
| Commerce | Product/inventory management, discount codes |
| Finance | Revenue breakdown, payout queue, GST reports |
| AI / Ephemeris Config | Model selection, prompt tuning, ephemeris settings |
| Analytics | Funnel analysis, cohort retention, revenue attribution |

RBAC roles: `super_admin`, `ops_manager`, `content_editor`, `support_agent`, `finance_viewer`, `moderator`

---

## 11. Build & Run

```bash
# Install dependencies
cd astroveda-react
npm install

# Development server (http://localhost:5173)
npm run dev

# TypeScript type-check (0 errors expected)
npx tsc --noEmit

# Production build
npm run build

# Preview production build locally
npm run preview
```

---

## 12. Known Issues / TODO

- [ ] Kundli chart SVG is a placeholder — needs real D3 or API-rendered chart
- [ ] Consultation flow is wired to WebSocket but no server exists yet — WS events are no-ops
- [ ] AI SSE chat falls back to mock responses — needs `ai-service` running
- [ ] Live stream playback URLs are placeholders — needs media server (Mux / Ant Media)
- [ ] No form validation library yet — current forms use native HTML5 validation only
- [ ] No error boundary component — uncaught render errors will show a blank screen
- [x] ~~Navbar is desktop-first — mobile hamburger menu not yet implemented~~ **FIXED** — hamburger menu added with mobile drawer
- [ ] No PWA config / service worker
- [ ] Accessibility audit pending — semantic HTML and ARIA labels need review
- [ ] No unit or integration tests yet

---

## 13. Change History

| Date | Change |
|---|---|
| Phase 1 | Reviewed original `.dc.html` / `support.js` prototype. Identified zero responsiveness, no accessibility, all-inline styles. |
| Phase 2 | Scaffolded React 18 + Vite + TypeScript + Tailwind project. Built cosmic dark design system. Implemented all 8 pages and 6 home sections. |
| Phase 2 fix | Fixed unescaped apostrophes in `AISection.tsx` (JSX string literal bug). TypeScript now 0 errors. |
| Phase 3 | Built complete shared infrastructure: type system, API client with JWT interceptor, endpoint registry, React Query key factory, utility functions, zodiac metadata. |
| Phase 3 | Built all feature hooks with mock fallback: horoscope, kundli, astrologers, consultation, live, AI chat, shop, panchang. |
| Phase 3 | Built auth system: AuthContext, LoginPage (email + OTP tabs), RegisterPage. |
| Phase 3 | Built astrologer profile page with reviews and booking slots. |
| Phase 3 | Updated Navbar to be auth-aware and cart-count-aware. |
| Phase 3 | Updated App.tsx and main.tsx with all providers and routes. |
| Phase 4 | Created `DEVELOPMENT_LOG.md` — full documentation of everything built. |
| Phase 5 (bug fixes) | Fixed HoroscopePage — sign selector now route-driven (not hardcoded index). |
| Phase 5 | Fixed AstrologersPage — search bar now functional with state + filter logic. |
| Phase 5 | Fixed ShopPage — "Add" button now calls `addItem` from CartContext (cart fully wired). |
| Phase 5 | Fixed MatchmakingPage — removed dynamic Tailwind class bug (JIT can't resolve `text-${var}-400`). |
| Phase 5 | Added mobile-responsive Navbar with hamburger menu and full-page drawer. |
| Phase 5 | Added `/privacy` and `/support` placeholder routes to prevent 404s from Footer links. |
| Phase 5 | Re-verified TypeScript — 0 errors. |
