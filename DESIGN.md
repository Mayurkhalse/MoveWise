# Design System — One-Stop Mobility Platform

**Direction:** Minimal & modern — clean, generous whitespace, restrained neutral palette, one accent spent deliberately.
**Stack:** Tailwind CSS (utility layer + design tokens) + Framer Motion (animation).
**Principle:** Responsive-first. Every component is designed mobile-first, then expanded for tablet/desktop — not the reverse.

---

## 1. Concept

The subject is *routes* — a passenger's commute is a sequence of legs, a trucker's job is a route overlap, a match is two routes intersecting. The design should visually earn its subject rather than decorate it.

**Signature element: the Route Line.**
A single continuous line (solid where a route is confirmed, dashed where it's pending) runs through trip legs, match cards, and progress states across the whole product. It's the one recurring motif — used to connect trip legs on the planner, to show overlap between two people's commutes on a match card, and to animate progress during an active trip. Everything else stays quiet so this element does the remembering.

**Why not the defaults:** no warm-cream-and-terracotta, no near-black-with-neon-accent, no dense hairline-rule newspaper grid. Mobility products live or die on legibility at a glance (often mid-commute, one-handed, outdoors) — so the palette is a cool, high-clarity neutral system with one confident accent, not a mood board.

---

## 2. Design Tokens

### 2.1 Color

| Token | Hex | Usage |
|---|---|---|
| `paper` | `#FAFAFA` | App background |
| `surface` | `#FFFFFF` | Cards, sheets, modals |
| `ink-900` | `#14161A` | Primary text |
| `ink-600` | `#4B4F58` | Secondary text |
| `ink-300` | `#9CA0AA` | Placeholder, disabled text |
| `line-200` | `#E6E7EB` | Borders, dividers |
| `signal-600` | `#2F5DE3` | Primary accent — CTAs, active states, the Route Line when confirmed |
| `signal-100` | `#E8EDFC` | Accent tints — selected chips, subtle highlight backgrounds |
| `safety-600` | `#E23F3F` | Reserved exclusively for SOS / emergency / destructive actions — never decorative |
| `confirm-600` | `#1FAA6D` | Match confirmed, successful payment, delivered status |
| `warn-600` | `#C9861A` | Pending verification, expiring match/listing |

**Rule:** `signal-600` is the only color allowed to feel "branded." `safety-600` must never appear anywhere except SOS/emergency contexts — its meaning has to stay unambiguous. This is a functional constraint, not just a style one.

### 2.2 Typography

| Role | Typeface | Notes |
|---|---|---|
| Display (headlines, screen titles) | **Cabinet Grotesk** (or General Sans as fallback) | Geometric, slightly characterful, used at large sizes only — never for body copy |
| Body (UI text, descriptions) | **Inter** | Neutral, highly legible at small sizes, wide language support |
| Utility / data (route codes, timestamps, prices, ride codes) | **JetBrains Mono** | Tabular figures — route codes and prices must never visually jitter as digits change |

**Type scale (mobile base, `rem`):**

| Style | Size | Weight | Line-height |
|---|---|---|---|
| Display / H1 | 2.0rem | 600 | 1.15 |
| H2 | 1.5rem | 600 | 1.2 |
| H3 | 1.125rem | 600 | 1.3 |
| Body | 0.9375rem | 400 | 1.5 |
| Caption / label | 0.8125rem | 500 | 1.4 |
| Data / mono | 0.875rem | 500 | 1.3 |

Scale up H1→2.75rem and H2→1.875rem at `lg` breakpoint and above; body stays fixed for reading comfort.

### 2.3 Spacing & Layout

- Base unit: **4px**. Tailwind default scale used as-is (`1 = 4px … 16 = 64px`) — no custom spacing scale needed.
- Page gutters: `16px` mobile, `24px` tablet, `32px+` desktop (`px-4 md:px-6 lg:px-8`).
- Max content width: `640px` for single-column flows (trip planner, matching), `1200px` for dashboards (corporate, freight fleet).

### 2.4 Radius, Elevation, Border

| Token | Value | Usage |
|---|---|---|
| `radius-sm` | 6px | Chips, badges, inputs |
| `radius-md` | 10px | Cards, buttons |
| `radius-lg` | 16px | Sheets, modals |
| `shadow-card` | `0 1px 2px rgba(20,22,26,0.04), 0 4px 12px rgba(20,22,26,0.06)` | Default card elevation — kept very soft, no heavy drop shadows |
| `border` | `1px solid line-200` | Default separators, preferred over shadow where possible to keep the UI flat and calm |

No pill-shaped buttons, no zero-radius sharp edges — the deliberate middle ground reinforces "clean and modern" without reading as either startup-cliché-rounded or brutalist-sharp.

### 2.5 Responsive Breakpoints (Tailwind defaults, used as-is)

| Breakpoint | Width | Primary layout shift |
|---|---|---|
| Base (mobile) | `< 640px` | Single column, bottom nav, sheet-style modals |
| `sm` | `≥ 640px` | Wider cards, dialog-style modals replace full sheets |
| `md` | `≥ 768px` | Two-column layouts appear (e.g., trip planner + map side-by-side) |
| `lg` | `≥ 1024px` | Sidebar navigation replaces bottom nav; dashboards (corporate, fleet) become viable |
| `xl` | `≥ 1280px` | Dashboards gain a third column (detail panel) |

**Mobile-first rule:** every component's base Tailwind classes target mobile; `md:`/`lg:` prefixes only ever *add* layout, never restructure the mental model. A trip that's a vertical list of legs on mobile stays a vertical list on desktop — it just sits next to a map instead of below it.

---

## 3. Motion System (Framer Motion + Tailwind)

Motion is used to reinforce the "route" metaphor and to give safety-critical actions unmistakable feedback — not for decoration.

| Interaction | Treatment | Notes |
|---|---|---|
| Page/route transitions | Fade + 8px slide, 200ms, `ease-out` | Consistent across the whole app via a shared `AnimatePresence` wrapper |
| Route Line draw-in | Animate `pathLength` 0→1 over 500ms when a trip plan or match loads | This is the signature moment — every trip/match screen should earn it once, not repeat it on every re-render |
| Card hover/press | Scale 0.98 on press (mobile tap), subtle `shadow-card` lift on hover (desktop) | 100ms, keeps interactions feeling immediate |
| Match found | Card scales in from 0.95→1 with a soft opacity fade, 300ms | Deliberately restrained — a celebratory but not gimmicky moment |
| SOS button | Persistent slow pulse (opacity 1↔0.85, 1.6s loop) when a trip is active; on press, an immediate solid-fill "confirmed" state with no delay | Feedback must be instant and unambiguous — no cute animation should ever slow down an SOS trigger |
| Live location marker | Continuous soft pulse ring, CSS/Framer `scale` + `opacity` loop | Signals "live," not alarming |
| Bottom nav (mobile) | Active tab indicator slides via `layoutId`, 200ms | Framer Motion shared-layout animation |
| List loading | Skeleton shimmer, not spinners, for trip legs / match lists / load listings | Feels faster, matches the flat/calm surface language |

**Reduced motion:** every animation above must be wrapped to respect `prefers-reduced-motion` — transitions collapse to instant or opacity-only fades, the Route Line draw-in becomes a static fully-drawn line, and the SOS pulse becomes a static solid state. Safety-critical elements (SOS, live marker) must remain visually distinguishable even with motion off.

---

## 4. Core Components (visual spec, no implementation code)

| Component | Key states | Notes |
|---|---|---|
| `Button` | primary (`signal-600` fill), secondary (outline), destructive (`safety-600`, SOS/cancel only), disabled | Primary is the only filled button style outside safety context |
| `Card` | default, selected (`signal-100` tint + `signal-600` border), pending (dashed border) | Dashed border reused from the Route Line language for "pending" states generally |
| `RouteLegChip` | mode icon (metro/bus/rickshaw/carpool/walk) + time | Connected to neighboring chips by the Route Line |
| `MatchCard` | proposed, accepted, confirmed (ride code shown), expired | Two mini route lines converge visually to show overlap % |
| `VerifiedBadge` | unverified (outline), phone-verified (`signal-600`), id-verified (`confirm-600`, filled) | Same badge component reused for both passenger and freight/driver verification |
| `SosButton` | idle (subtle, bottom-corner), active-trip (pulsing, more prominent), triggered (solid `safety-600`, full-bleed confirmation) | Always reachable within one tap during any active trip, regardless of screen |
| `BottomNav` (mobile) / `Sidebar` (desktop, `lg+`) | same 4–5 destinations, icon+label mobile, icon+label+section-grouping desktop | Never more than 5 primary destinations on mobile |
| `MapView` | default, route-overlay (with Route Line), live-tracking (with pulse marker) | Map chrome kept minimal — no busy default POI clutter |

---

## 5. Key Screens (Wireframe-level)

### 5.1 Trip Planner (Passenger — primary mobile screen)

```
Mobile (<640px)                         Desktop (≥1024px)
┌─────────────────────────┐             ┌───────────────────────────────────────┐
│  ≡   Commute   ⚪profile │             │  Logo   Commute | Freight     ⚪profile │
├─────────────────────────┤             ├───────────────┬─────────────────────────┤
│  From: [ Home        ]  │             │ From/To inputs │                         │
│  To:   [ Work         ] │             │ Leg list       │       Map View          │
│                         │             │ (Route Line    │   (route drawn live,     │
│  ┄ Leg 1: Walk  5 min   │             │  connecting    │    updates as legs       │
│  ┄ Leg 2: Metro 18 min  │             │  legs)         │    are added)            │
│  ● Leg 3: Carpool match │             │                │                         │
│    available — 2 people │             │ [Find carpool  │                         │
│    overlap your route   │             │  matches] CTA  │                         │
│                         │             │                │                         │
│  [ Find carpool match ] │             └───────────────┴─────────────────────────┘
├─────────────────────────┤
│ 🏠  🔍  💳  ⚠️SOS  ⚪  │  ← bottom nav, SOS always visible if trip is active
└─────────────────────────┘
```
Mobile: map is a secondary, expandable sheet (tap to expand), so the leg list stays primary — most planning happens by scanning legs, not staring at a map. Desktop: map earns permanent screen real estate since there's room.

### 5.2 Carpool Match Found

```
┌─────────────────────────┐
│  ← Match found            │
├─────────────────────────┤
│   You  ┄┄┄┄●┄┄┄┄┄  Priya │
│        72% route overlap  │
│                           │
│  Priya K.  ✔ ID verified │
│  Leaves 8:12 AM · 4.3 km  │
│                           │
│  [ Accept match ]         │
│  [ View alternate matches]│
└─────────────────────────┘
```
The two route lines animate converging on load (the signature moment) — this is the one screen allowed a slightly more expressive animation, everywhere else stays quiet.

### 5.3 Active Trip / Safety

```
┌─────────────────────────┐
│  Live map, pulsing marker │
│  showing current position │
├─────────────────────────┤
│  Sharing with: Mom  ⚪    │
│  Ride code: 7 3 K 9        │
│  ETA 8:41 AM               │
│                           │
│           ⚠️               │
│      [ SOS — hold to      │
│         trigger ]          │
└─────────────────────────┘
```
SOS uses a deliberate "press and hold" affordance (not accidental single-tap) but the moment it's triggered, feedback is instant, full-bleed `safety-600`, with one-tap options: "I'm safe" / "Call trusted contact" / "Call emergency services."

### 5.4 Freight — Load-to-Truck Matching (Fleet owner, desktop-first)

```
┌───────────────────────────────────────────────────────────┐
│ Logo   Commute | Freight        Fleet: 4 trucks   ⚪profile │
├───────────┬───────────────────────────────────────────────┤
│  Sidebar   │  Empty legs             Suggested loads        │
│  My Trucks │  ┄ TRK-1102             ● 3 matches — 88% fit │
│  Loads     │    Pune → Nashik        ● 2 matches — 71% fit │
│  Matches   │    Available 9–11 AM                          │
│  Bookings  │                          [ View match ] →     │
└───────────┴───────────────────────────────────────────────┘
```
Freight is desktop-first (fleet owners manage this from an office/desk more often than mid-route), so the sidebar layout — not bottom nav — is the default even at `md`, with a mobile fallback that collapses to a simpler single-column list.

### 5.5 Corporate Dashboard (B2B, Phase 2, desktop-first)

```
┌───────────────────────────────────────────────────────────┐
│  Acme Corp — Commute Dashboard                              │
├───────────────┬─────────────────────┬────────────────────┤
│ 340 employees  │  62% using carpool   │  ESG: 4.1t CO₂      │
│ enrolled       │  matching this month │  saved this month   │
├───────────────┴─────────────────────┴────────────────────┤
│  Employee commute list (searchable/filterable table)        │
└───────────────────────────────────────────────────────────┘
```
Stat cards use the same `Card` component as consumer screens — no separate "enterprise" visual language, just denser layout and tabular data, so the product still feels like one brand across B2C and B2B surfaces.

---

## 6. Responsive Strategy Summary

- **Navigation:** bottom nav (mobile, `< 1024px`) → sidebar (`lg+`). Same destinations, same icons, label always visible (never icon-only, for clarity during quick glances mid-commute).
- **Maps:** collapsible sheet (mobile) → permanent side panel (`md+`).
- **Dashboards (corporate, freight):** stack into single-column card lists below `md`; table/grid layouts only from `lg` up.
- **Modals:** full-height bottom sheets on mobile (swipe-to-dismiss), centered dialogs from `sm` up.
- **Touch targets:** minimum 44×44px on all interactive elements, regardless of breakpoint.
- **Typography:** body text size never shrinks below 0.9375rem, even on the smallest supported viewport (360px) — commute apps are often read one-handed, sometimes outdoors.

---

## 7. Accessibility Floor (non-negotiable, ties into safety principle)

- Visible keyboard focus ring (`2px solid signal-600`, offset 2px) on every interactive element.
- Color is never the only status signal — verification badges, match status, and SOS states all pair color with an icon and text label.
- Minimum contrast: 4.5:1 for body text, 3:1 for large display text, checked against `paper`/`surface` backgrounds.
- `prefers-reduced-motion` respected everywhere per §3.
- SOS and safety controls must remain fully operable via screen reader and keyboard alone — this is treated as a safety requirement, not a general accessibility nicety.
