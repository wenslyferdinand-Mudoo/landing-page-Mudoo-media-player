# MUDOO — Product Requirements Document

## Original Problem Statement
Build a premium, high-conversion, global-grade landing page for **Mudoo** — an AI-powered offline music player for Android (7.0+). The site must compete visually with Spotify / Apple Music / Tesla / Netflix UI: dark theme, neon accents (teal → blue → purple → pink), glassmorphism, parallax, animated gradients, floating UI cards, audio visualizers. Multi-language: FR (primary) / EN / Kreyòl Ayisyen / Español. Primary CTA: download (APK direct + Play Store "Coming Soon"). Includes newsletter form + contact mailto to mudooplayer.feedback@gmail.com.

## User Personas
1. **The Caribbean / African / Latino Music Lover** — large offline collection (Compas, Zouk, Kompa, Afro, Salsa, Gospel) — wants intelligent organization by language and genre.
2. **The Audiophile** — listens to FLAC/WAV, wants powerful EQ, no streaming dependency.
3. **The Power User** — frustrated with messy stock players, large library (1000+ tracks), wants smart playlists, statistics, and clean UI.
4. **The Offline Traveller** — limited internet, wants 100% offline functionality.

## Core Requirements (Static)
- Dark UI premium aesthetic with cinematic feel
- 4-language i18n toggle, persisted to localStorage
- Real Mudoo app screenshots embedded in phone mockups
- Working newsletter (POST /api/newsletter/subscribe, MongoDB persisted, unique email index)
- Working contact form (POST /api/contact, MongoDB persisted)
- "Coming Soon" placeholder for both APK direct download and Google Play
- Email contact: mudooplayer.feedback@gmail.com
- Social links (placeholders for now)
- Mobile-first responsive

## Architecture
- **Backend**: FastAPI + MongoDB (motor). Endpoints under `/api`:
  - `GET /api/` — health/welcome
  - `GET /api/health` — DB ping
  - `POST /api/newsletter/subscribe` — unique-email index, returns subscribed/already_subscribed
  - `GET /api/newsletter/subscribers` — list (no auth — MVP)
  - `POST /api/contact` — store name/email/message/locale
  - `GET /api/contact/messages` — list (no auth — MVP)
- **Frontend**: React 19 + CRA + Tailwind + shadcn/ui + Framer Motion + react-fast-marquee + lucide-react + sonner. Custom i18n context with 4 locales.
- **Fonts**: Clash Display (display) + Inter (body) via Fontshare/Google Fonts.

## What's Been Implemented (December 2025)
- ✅ Premium responsive landing page (10 sections: Nav, Hero, CoreValue, Features, AI, Audio, UX, SocialProof, Download, Footer)
- ✅ 4-language switcher (FR/EN/HT/ES) with localStorage persistence
- ✅ Hero with 3D-tilted phone mockup (Now Playing screenshot), waveform stat card, floating culture chips (Compas, Zouk, Afro, Latino)
- ✅ Bento grid with 9 features + cultural-tags marquee + animated EQ
- ✅ AI Intelligence section with sticky phone + 4 floating analytical tags
- ✅ Interactive 5-preset EQ console (chill/bass/focus/party/vocal) with animated bars
- ✅ Horizontal scrollable phone showcase with all 4 real screenshots
- ✅ 6 credible testimonials with 4.9★ rating, gradient avatars, kinetic background text
- ✅ Download section: APK + Play Store buttons, hover tooltips, sonner "Coming Soon" toast
- ✅ Newsletter form (backend persisted, dedup) + Contact form (backend persisted) + mailto link
- ✅ Footer with 3 link columns, 4 social placeholders, copyright
- ✅ MongoDB unique index on newsletter.email at startup
- ✅ data-testid coverage across all interactive elements

## What's Been Implemented (February 2026)
- ✅ CRO rebuild: Hero v2, WhyMudoo, TrustSecurity, HowItWorks, AppShowcase, MeetTheFounder
- ✅ Firebase JSON → GitHub Releases automated version fetcher (`useRelease.js` + `LatestRelease.jsx`)
- ✅ Backend `/api/release` CORS fallback proxy
- ✅ Animated hamburger + magnetic navigation
- ✅ **AboutMudoo section**: 4-pillar grid (AI / Audio / Engine / Vision) + closing statement
- ✅ **FAQ section**: 10 Mudoo-specific questions (what/free/offline/diff/ai/import/privacy/platforms/playlists/updates), accordion exclusivity, FAQPage JSON-LD for SEO, mailto fallback
- ✅ Full FR/EN/HT/ES translations for About, FAQ, Founder blocks
- ✅ Default locale forced to FR (primary language) for first-time visitors
- ✅ Mobile language switcher auto-closes drawer on selection

## What's Been Implemented (Feb 15, 2026 — Resend integration)
- ✅ **Resend transactional email** fully wired end-to-end (real emails delivered to `mudooplayer.feedback@gmail.com`)
- ✅ **Vercel Serverless Functions** at `/app/frontend/api/contact.js`, `/app/frontend/api/newsletter/subscribe.js`, `/app/frontend/api/release.js` — production-ready Node runtime with Resend SDK, CORS headers, server-side validation, error codes
- ✅ **FastAPI backend** also emails via Resend (`send_email()` helper using `asyncio.to_thread` non-blocking, `asyncio.create_task` background dispatch) — works for dev/preview
- ✅ **Field-level validation** (name min 2 / email regex / message min 5) with inline red borders + branded error text in 4 languages
- ✅ **Error code mapping**: backend returns `invalid_fields` / `email_service_unavailable` / `send_failed` → frontend toasts localized per error
- ✅ **Relative `/api/*` URLs everywhere** — REACT_APP_BACKEND_URL dependency removed from Footer.jsx → app is now truly portable Vercel/Emergent/any host
- ✅ `noValidate` on both contact + newsletter forms to disable native HTML5 popups in favor of custom branded errors
- ✅ Auto-clear field error when user starts typing
- ✅ HTML email template: branded Mudoo gradient header + Reply-To set to visitor's email (one-click reply from Gmail)
- ✅ Newsletter dedup: 2nd submission returns `already_subscribed` without re-sending email
- ✅ `.env.example` documenting Vercel env vars to set

## Verified Tests
- iteration_1 — Backend: 10/10 pytest (100%), Frontend: 95%
- iteration_2 (Feb 2026) — Frontend 100%
- iteration_3 (Feb 14 2026) — Backend 100% (9/9 incl admin auth), Frontend 100% after Footer.linkCols fix
- iteration_4 (Feb 15 2026) — Backend 100% (13/13 incl Resend), Frontend 95→100% after newsletter `noValidate` fix

## Backlog
### P1 (next sprint)
- [ ] Real APK file hosting + download trigger (replace "Coming Soon")
- [ ] Real Google Play Store URL once published
- [ ] Watch demo video (currently anchor link)
- [ ] About / Privacy / Terms / FAQ sub-pages
- [ ] SEO meta tags, OG image, sitemap.xml, robots.txt
- [ ] Auth on /api/newsletter/subscribers and /api/contact/messages (admin only)

### P2 (nice to have)
- [ ] Lenis smooth-scroll integration
- [ ] Analytics (GA4 / Plausible)
- [ ] Newsletter double opt-in via email
- [ ] Animated logo intro on first visit
- [ ] Lighthouse performance pass (image lazy-load, font preload)
- [ ] Testimonials carousel auto-rotate option
- [ ] Dark/light theme toggle (currently dark-only)

## Tech Notes
- All interactive elements carry `data-testid` for QA
- Brand gradient: `linear-gradient(135deg, #5EEAD4 0%, #60A5FA 33%, #A78BFA 66%, #F472B6 100%)`
- App requirements callout: Android 7.0+
