# One-Stop Mobility Platform — Technical README
Name : MoveWise
**Scope covered in this document:** Phase 1 (Passenger MVP) + Phase 2 (Passenger Retention + Freight MVP), as defined in the product feature list. Phase 3 (ML matching, real operator pass integration, multi-city, insurance, data products) is intentionally out of scope here and only summarized at the end for context.

**Stack:**
- Frontend: React (JavaScript, not TypeScript)
- Backend: FastAPI (Python)
- Database: MongoDB
- Async/Realtime layer: Redis (optional but recommended from Phase 2 onward — see §7)

---

## 1. One-Liner

A single platform solving urban daily commuting (multi-modal trip planning + shared-leg carpooling + safety) **and** intercity freight inefficiency (empty-truck-return matching) — under one brand, one trust/verification layer, and one payments infrastructure, served through two purpose-built experiences ("Commute" mode and "Freight" mode) inside one app shell.

---

## 2. Core Differentiators (USPs)

| # | USP | Status |
|---|---|---|
| 1 | Shared-leg carpool matching (partial route overlap, not full O-D match) | Genuinely differentiated — build this first, build it well |
| 2 | Unified multi-modal pass across metro + bus + rickshaw | Table stakes — necessary but not a standalone pitch |
| 3 | Safety-first design baked into the core loop (SOS, live tracking, verified matching) | Genuinely differentiated |
| 4 | One platform spanning passenger + freight mobility | Ambitious, real, but requires freight to be built seriously, not bolted on |
| 5 | Corporate/campus B2B mode | Genuinely differentiated — cleaner enterprise wedge than consumer-only |

---

## 3. High-Level Architecture

Layered architecture, single React SPA acting as the client for two "modes" (Commute / Freight) that share auth, wallet, and safety infrastructure but never share matching logic.

```
┌─────────────────────────────────────────────────────────────┐
│                        React SPA (JS)                        │
│   Mode Switch: "Commute" ⇄ "Freight"                          │
│   State: Redux Toolkit or Context+Zustand                     │
│   HTTP: Axios (REST)   Realtime: Socket.IO / native WebSocket │
└───────────────┬────────────────────────────────────────────┘
                │  HTTPS (REST) + WSS (live location, SOS, chat)
┌───────────────▼────────────────────────────────────────────┐
│                     FastAPI Backend                          │
│  ┌──────────────┐ ┌───────────────┐ ┌──────────────────┐    │
│  │ Auth &        │ │ Passenger      │ │ Freight           │    │
│  │ Verification  │ │ Module         │ │ Module            │    │
│  │ Router        │ │ Router         │ │ Router            │    │
│  └──────────────┘ └───────────────┘ └──────────────────┘    │
│  ┌──────────────┐ ┌───────────────┐ ┌──────────────────┐    │
│  │ Safety        │ │ Wallet/       │ │ Notification       │    │
│  │ Service       │ │ Ledger        │ │ Service             │    │
│  │ (cross-cut)   │ │ Service       │ │ (push/SMS/email)    │    │
│  └──────────────┘ └───────────────┘ └──────────────────┘    │
│  Matching Engines run as separate service modules:            │
│    - passenger_matching_engine (route overlap + time window)  │
│    - freight_matching_engine (route overlap + capacity + date)│
└───────────────┬───────────────────────┬─────────────────────┘
                │                        │
        ┌───────▼────────┐      ┌────────▼─────────┐
        │   MongoDB       │      │  Redis (Phase 2+) │
        │ (source of truth│      │ - matching job queue│
        │  for all data)  │      │ - live-location cache│
        └─────────────────┘      │ - rate limiting      │
                                  └───────────────────┘
                │
┌───────────────▼────────────────────────────────────────────┐
│                    External Integrations                     │
│  - GTFS static feed ingestion (metro/bus schedule + routes)  │
│  - Maps/Routing engine (Google Maps / Mapbox / OSRM)          │
│  - SMS/OTP provider (phone verification)                      │
│  - Payment gateway — simulated in Phase 1, real UPI in Phase 2│
│  - Push notifications (FCM)                                   │
│  - Document/ID verification provider (Aadhaar/DL OCR API)     │
└─────────────────────────────────────────────────────────────┘
```

**Why this split:** the product doc is explicit that passenger and freight matching algorithms, user flows, and data models must stay separate. Only account/auth, payments/wallet, trust & verification, maps/routing, and notifications are shared.

---

## 4. Frontend — File Structure (React, JavaScript)

```
mobility-platform-frontend/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── app/
│   │   ├── App.jsx                     # Root component, mode switch (Commute/Freight)
│   │   ├── store.js                    # Redux Toolkit store config
│   │   └── routes.jsx                  # Route definitions per mode
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── components/             # LoginForm, OtpVerify, IdUploadForm
│   │   │   ├── slices/authSlice.js
│   │   │   └── api.js                  # calls to /auth/* endpoints
│   │   │
│   │   ├── commute/                    # Passenger vertical
│   │   │   ├── trip-planner/
│   │   │   │   ├── components/         # LegSelector, RouteMap, MultiLegSummary
│   │   │   │   ├── slices/tripSlice.js
│   │   │   │   └── api.js
│   │   │   ├── carpool-matching/
│   │   │   │   ├── components/         # MatchCard, MatchRequestModal, RideCodeConfirm
│   │   │   │   ├── slices/matchSlice.js
│   │   │   │   └── api.js
│   │   │   ├── recurring-commute/      # Phase 2 — auto-matching setup
│   │   │   ├── corporate-dashboard/    # Phase 2 — B2B employer view
│   │   │   └── wallet/
│   │   │       ├── components/         # WalletLedger, TopUpModal
│   │   │       └── api.js
│   │   │
│   │   ├── freight/                    # Freight vertical (Phase 2)
│   │   │   ├── fleet-registration/
│   │   │   │   ├── components/         # TruckForm, DocumentUpload
│   │   │   │   └── api.js
│   │   │   ├── load-listing/
│   │   │   │   ├── components/         # LoadPostForm, LoadCard
│   │   │   │   └── api.js
│   │   │   ├── empty-leg-listing/
│   │   │   │   ├── components/         # EmptyLegForm, RouteAvailability
│   │   │   │   └── api.js
│   │   │   ├── freight-matching/
│   │   │   │   ├── components/         # MatchList, MatchDetail
│   │   │   │   └── api.js
│   │   │   └── booking/
│   │   │       ├── components/         # BookingConfirm, NegotiatedPriceForm
│   │   │       └── api.js
│   │   │
│   │   └── safety/                     # Cross-cutting, used inside both verticals
│   │       ├── components/             # SosButton, TrustedContactPicker, LiveShareBanner
│   │       ├── slices/safetySlice.js
│   │       └── api.js
│   │
│   ├── shared/
│   │   ├── components/                 # Button, Modal, Loader, MapView, VerifiedBadge
│   │   ├── hooks/                      # useSocket.js, useGeolocation.js, useDebounce.js
│   │   ├── services/
│   │   │   ├── httpClient.js           # Axios instance + interceptors
│   │   │   ├── socketClient.js         # WebSocket connection manager
│   │   │   └── storage.js              # local/session storage wrapper
│   │   ├── constants/                  # matchStatus.js, vehicleTypes.js, cargoTypes.js
│   │   └── utils/                      # formatDistance.js, formatCurrency.js, dateUtils.js
│   │
│   ├── assets/                         # icons, illustrations, brand assets
│   ├── styles/                         # global.css, theme.js
│   └── index.jsx
│
├── .env.example
├── package.json
└── README.md
```

---

## 5. Backend — File Structure (FastAPI, Python)

```
mobility-platform-backend/
├── app/
│   ├── main.py                         # FastAPI app instance, router registration, CORS/middleware
│   ├── config.py                       # Settings via pydantic-settings (env vars)
│   ├── dependencies.py                 # Shared FastAPI dependencies (auth guard, db session, pagination)
│   │
│   ├── core/
│   │   ├── security.py                 # JWT issuing/verification, password hashing
│   │   ├── otp.py                      # OTP generation/verification logic
│   │   └── exceptions.py               # Custom exception classes + handlers
│   │
│   ├── db/
│   │   ├── mongo_client.py             # Motor (async) MongoDB client singleton
│   │   └── indexes.py                  # Index creation script (geo, compound, unique)
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── router.py               # /auth/* endpoints
│   │   │   ├── schemas.py              # Pydantic request/response models
│   │   │   └── service.py              # Business logic: register, OTP, ID verification
│   │   │
│   │   ├── users/
│   │   │   ├── router.py               # /users/* (profile, trusted contacts)
│   │   │   ├── schemas.py
│   │   │   └── service.py
│   │   │
│   │   ├── commute/                    # Passenger vertical
│   │   │   ├── trip_planner/
│   │   │   │   ├── router.py           # /commute/trips/*
│   │   │   │   ├── schemas.py
│   │   │   │   └── service.py          # GTFS lookup, multi-leg composition
│   │   │   ├── carpool_matching/
│   │   │   │   ├── router.py           # /commute/matches/*
│   │   │   │   ├── schemas.py
│   │   │   │   └── engine.py           # Rule-based matching: route overlap % + time window
│   │   │   ├── recurring_commute/      # Phase 2
│   │   │   │   ├── router.py
│   │   │   │   └── service.py
│   │   │   ├── corporate/              # Phase 2 — B2B
│   │   │   │   ├── router.py           # /commute/corporate/*
│   │   │   │   ├── schemas.py
│   │   │   │   └── service.py
│   │   │   └── wallet/
│   │   │       ├── router.py           # /commute/wallet/*
│   │   │       ├── schemas.py
│   │   │       └── service.py          # Ledger writes, Phase 2 real UPI integration
│   │   │
│   │   ├── freight/                    # Freight vertical (Phase 2)
│   │   │   ├── fleet/
│   │   │   │   ├── router.py           # /freight/fleet/*
│   │   │   │   ├── schemas.py
│   │   │   │   └── service.py
│   │   │   ├── loads/
│   │   │   │   ├── router.py           # /freight/loads/*
│   │   │   │   ├── schemas.py
│   │   │   │   └── service.py
│   │   │   ├── empty_legs/
│   │   │   │   ├── router.py           # /freight/empty-legs/*
│   │   │   │   ├── schemas.py
│   │   │   │   └── service.py
│   │   │   ├── matching/
│   │   │   │   ├── router.py           # /freight/matches/*
│   │   │   │   ├── schemas.py
│   │   │   │   └── engine.py           # Rule-based: route overlap + capacity fit + date window
│   │   │   └── booking/
│   │   │       ├── router.py           # /freight/bookings/*
│   │   │       ├── schemas.py
│   │   │       └── service.py
│   │   │
│   │   ├── safety/                     # Cross-cutting
│   │   │   ├── router.py               # /safety/* — SOS, live-share, ride-code, trip logs
│   │   │   ├── schemas.py
│   │   │   ├── service.py
│   │   │   └── websocket.py            # Live location push, SOS broadcast
│   │   │
│   │   └── notifications/
│   │       ├── router.py               # /notifications/*
│   │       ├── schemas.py
│   │       └── service.py              # Push/SMS/email dispatch
│   │
│   ├── integrations/
│   │   ├── gtfs_ingest.py              # Static GTFS parsing job
│   │   ├── maps_client.py              # Google Maps/Mapbox/OSRM wrapper
│   │   ├── sms_provider.py             # OTP delivery
│   │   ├── payment_gateway.py          # Phase 2 real UPI integration (simulated stub in Phase 1)
│   │   └── id_verification_provider.py # Aadhaar/DL OCR verification
│   │
│   └── workers/
│       ├── celery_app.py               # Celery + Redis broker config (Phase 2+)
│       ├── matching_tasks.py           # Async re-run of matching engines
│       └── notification_tasks.py       # Async push/SMS dispatch
│
├── tests/
│   ├── test_auth.py
│   ├── test_commute_matching.py
│   ├── test_freight_matching.py
│   └── test_safety.py
│
├── .env.example
├── requirements.txt
└── README.md
```

---

## 6. Database — MongoDB Collections & Schemas

MongoDB was chosen for schema flexibility during rapid MVP iteration. Each collection below lists field name, type, and purpose. Relationships are maintained via referenced `ObjectId`s (no embedding of large/growing sub-documents, except where noted).

### 6.1 Shared / Platform-Level Collections

**`users`**
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `phone_number` | String | Unique, indexed |
| `full_name` | String | |
| `email` | String | Optional |
| `password_hash` | String | Null if OTP-only auth |
| `role` | Enum | `passenger`, `fleet_owner`, `corporate_admin`, `admin` |
| `verification_status` | Enum | `unverified`, `phone_verified`, `id_verified` |
| `id_document_ref` | ObjectId | → `verification_documents` |
| `gender` | String | Optional, used only if women-safety mode is enabled later |
| `home_location` | GeoJSON Point | For nearby matching |
| `work_location` | GeoJSON Point | For recurring commute (Phase 2) |
| `trusted_contacts` | Array[ObjectId] | → `trusted_contacts` |
| `wallet_id` | ObjectId | → `wallets` |
| `corporate_account_id` | ObjectId | Nullable, Phase 2 |
| `created_at` / `updated_at` | Datetime | |

**`verification_documents`**
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `user_id` | ObjectId | → `users` |
| `document_type` | Enum | `aadhaar`, `driving_license`, `pan`, `vehicle_rc`, `gst` |
| `document_number_masked` | String | |
| `file_url` | String | Object storage reference |
| `status` | Enum | `pending`, `approved`, `rejected` |
| `reviewed_by` | ObjectId | Nullable, admin user |
| `created_at` | Datetime | |

**`trusted_contacts`**
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `user_id` | ObjectId | Owner |
| `name` | String | |
| `phone_number` | String | |
| `relationship` | String | Optional |

**`wallets`**
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `user_id` | ObjectId | |
| `balance` | Decimal128 | |
| `mode` | Enum | `simulated` (Phase 1), `real` (Phase 2) |
| `currency` | String | Default `INR` |
| `updated_at` | Datetime | |

**`wallet_transactions`**
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `wallet_id` | ObjectId | |
| `type` | Enum | `debit`, `credit` |
| `amount` | Decimal128 | |
| `reference_type` | Enum | `trip`, `topup`, `refund` |
| `reference_id` | ObjectId | Trip or top-up record |
| `gateway_txn_id` | String | Null in Phase 1 (simulated) |
| `status` | Enum | `pending`, `success`, `failed` |
| `created_at` | Datetime | |

**`notifications`**
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `user_id` | ObjectId | |
| `channel` | Enum | `push`, `sms`, `email` |
| `title` / `body` | String | |
| `related_type` | Enum | `match`, `sos`, `trip`, `booking` |
| `related_id` | ObjectId | |
| `read_status` | Boolean | |
| `created_at` | Datetime | |

---

### 6.2 Passenger (Commute) Collections

**`trips`** (a full multi-leg commute)
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `user_id` | ObjectId | |
| `origin` | GeoJSON Point | |
| `destination` | GeoJSON Point | |
| `legs` | Array[Object] | Embedded — small, bounded list per trip |
| `legs.$.mode` | Enum | `metro`, `bus`, `rickshaw`, `carpool`, `walk` |
| `legs.$.start_point` / `end_point` | GeoJSON Point | |
| `legs.$.start_time` / `end_time` | Datetime | |
| `legs.$.gtfs_route_id` | String | Nullable if seeded/estimated data |
| `legs.$.estimated_cost` | Decimal128 | |
| `status` | Enum | `planned`, `in_progress`, `completed`, `cancelled` |
| `recurring_template_id` | ObjectId | Nullable, → `recurring_commutes` (Phase 2) |
| `created_at` | Datetime | |

**`carpool_matches`**
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `leg_ids` | Array[ObjectId] | The two (or more) trip legs being matched |
| `user_ids` | Array[ObjectId] | Matched co-commuters |
| `overlap_percentage` | Float | Route overlap score used by matching engine |
| `time_window_diff_minutes` | Integer | |
| `status` | Enum | `proposed`, `accepted`, `confirmed`, `rejected`, `expired`, `completed` |
| `ride_code` | String | Short code both parties confirm at pickup |
| `ride_code_confirmed_by` | Array[ObjectId] | |
| `created_at` / `confirmed_at` | Datetime | |

**`recurring_commutes`** (Phase 2)
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `user_id` | ObjectId | |
| `days_of_week` | Array[Int] | |
| `origin` / `destination` | GeoJSON Point | |
| `preferred_time_window` | Object | `{start, end}` |
| `active` | Boolean | |

**`corporate_accounts`** (Phase 2, B2B)
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `company_name` | String | |
| `admin_user_ids` | Array[ObjectId] | |
| `employee_user_ids` | Array[ObjectId] | |
| `subsidy_config` | Object | e.g. `{type: 'percentage', value: 50}` |
| `billing_contact` | Object | |
| `created_at` | Datetime | |

---

### 6.3 Freight Collections (Phase 2)

**`fleet_owners`**
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `user_id` | ObjectId | → `users` (role = `fleet_owner`) |
| `company_name` | String | Optional, individual owners allowed |
| `gst_number` | String | |
| `verification_status` | Enum | `pending`, `verified`, `rejected` |

**`trucks`**
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `owner_id` | ObjectId | → `fleet_owners` |
| `vehicle_number` | String | Unique |
| `vehicle_type` | Enum | `mini_truck`, `lcv`, `heavy_truck`, `container`, etc. |
| `capacity_kg` | Float | |
| `capacity_volume_m3` | Float | |
| `documents` | Array[ObjectId] | → `verification_documents` |
| `driver_id` | ObjectId | Nullable, → `users` |
| `status` | Enum | `active`, `inactive`, `under_review` |

**`freight_loads`** (shipper-posted)
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `shipper_id` | ObjectId | → `users` |
| `origin` / `destination` | GeoJSON Point | |
| `cargo_type` | String | |
| `weight_kg` | Float | |
| `volume_m3` | Float | Optional |
| `pickup_window` | Object | `{start, end}` |
| `status` | Enum | `open`, `matched`, `in_transit`, `delivered`, `cancelled` |
| `created_at` | Datetime | |

**`empty_legs`** (trucker-posted return-leg availability)
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `truck_id` | ObjectId | → `trucks` |
| `origin` / `destination` | GeoJSON Point | |
| `available_window` | Object | `{start, end}` |
| `available_capacity_kg` | Float | |
| `status` | Enum | `open`, `matched`, `expired` |

**`freight_matches`**
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `load_id` | ObjectId | → `freight_loads` |
| `empty_leg_id` | ObjectId | → `empty_legs` |
| `overlap_percentage` | Float | |
| `capacity_fit` | Boolean | |
| `date_window_fit` | Boolean | |
| `status` | Enum | `proposed`, `negotiating`, `confirmed`, `rejected`, `expired` |
| `created_at` | Datetime | |

**`freight_bookings`**
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `match_id` | ObjectId | → `freight_matches` |
| `agreed_price` | Decimal128 | Manual/negotiated for MVP |
| `status` | Enum | `pending`, `confirmed`, `in_transit`, `delivered`, `disputed` |
| `pickup_confirmed_at` / `delivery_confirmed_at` | Datetime | |

---

### 6.4 Safety Collections (Cross-Cutting)

**`sos_alerts`**
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `user_id` | ObjectId | Trigger source |
| `trip_type` | Enum | `commute`, `freight_pickup` |
| `trip_reference_id` | ObjectId | → `trips`, `carpool_matches`, or `freight_bookings` |
| `location_at_trigger` | GeoJSON Point | |
| `status` | Enum | `triggered`, `acknowledged`, `resolved` |
| `resolved_by` | ObjectId | Nullable |
| `created_at` | Datetime | |

**`live_shares`**
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `user_id` | ObjectId | Sharer |
| `trusted_contact_id` | ObjectId | Recipient |
| `trip_reference_id` | ObjectId | |
| `share_token` | String | Unguessable link/token for the contact to view live location |
| `active` | Boolean | |
| `started_at` / `ended_at` | Datetime | |

**`trip_logs`** (audit trail, written even without live GPS)
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | |
| `trip_reference_id` | ObjectId | |
| `trip_type` | Enum | `commute`, `freight` |
| `participant_ids` | Array[ObjectId] | |
| `route_summary` | Object | Origin, destination, distance |
| `started_at` / `ended_at` | Datetime | |
| `duration_minutes` | Integer | |

### 6.5 Indexing Notes
- `2dsphere` geo indexes on all `GeoJSON Point` fields used in matching (`carpool_matches` inputs, `freight_loads.origin/destination`, `empty_legs.origin/destination`) — required for the route-overlap queries to perform acceptably.
- Compound index on `carpool_matches`: `(status, time_window_diff_minutes)`.
- Compound index on `freight_matches`: `(status, date_window_fit, capacity_fit)`.
- Unique index on `users.phone_number` and `trucks.vehicle_number`.
- TTL index (optional) on unconfirmed `carpool_matches`/`freight_matches` with `status: proposed` to auto-expire stale proposals.

---

## 7. Connectivity & Data Flow

**Client ↔ Backend**
- All standard CRUD and matching requests: REST over HTTPS, JSON payloads, JWT bearer token in `Authorization` header.
- Live location sharing, SOS broadcast, and match-status push: WebSocket connection (`/ws/safety`, `/ws/matching`) established after login; falls back to short-interval polling if WebSocket is unavailable.

**Backend ↔ MongoDB**
- Async access via Motor (MongoDB's async Python driver), one connection pool per FastAPI worker process.
- All writes to `wallet_transactions`, `sos_alerts`, and `trip_logs` happen inside a MongoDB multi-document transaction where the write must be atomic with a related update (e.g., wallet balance change + transaction record).

**Backend ↔ Redis** (introduced from Phase 2 for load: recurring matching jobs, corporate dashboards, live location caching)
- Celery worker pool consumes matching jobs (`matching_tasks.py`) so the matching engines don't block API request/response cycles.
- Redis also used as an ephemeral cache for "last known live location" per active trip, reducing MongoDB write frequency during a live share.

**Backend ↔ External Integrations**
| Integration | Direction | Purpose | Phase |
|---|---|---|---|
| GTFS static feed | Pull (scheduled job) | Populate metro/bus route + schedule data | 1 |
| Maps/Routing API | Pull (on-demand) | Route overlap calculation, distance/ETA | 1 |
| SMS/OTP provider | Push (on-demand) | Phone verification | 1 |
| ID/document verification API | Push (on-demand) | Aadhaar/DL/RC/GST checks | 1 |
| Payment gateway | Push (on-demand) | Simulated ledger writes (1) → real UPI transactions (2) | 1 → 2 |
| Push notification service (FCM) | Push (event-driven) | Match found, SOS ack, booking confirmed, etc. | 1 |

---

## 8. Core API Surface (by module)

Endpoints are grouped, not exhaustive — intended to define the connectivity contract, not a full spec.

**Auth & Verification** — `/auth/register`, `/auth/otp/send`, `/auth/otp/verify`, `/auth/login`, `/auth/id-verification/upload`, `/auth/id-verification/status`

**Users** — `/users/me`, `/users/me/trusted-contacts` (CRUD)

**Commute — Trip Planning** — `/commute/trips` (create/list), `/commute/trips/{id}`, `/commute/trips/{id}/legs`

**Commute — Carpool Matching** — `/commute/matches/propose`, `/commute/matches/{id}/accept`, `/commute/matches/{id}/confirm-ride-code`, `/commute/matches/{id}` (status)

**Commute — Recurring (Phase 2)** — `/commute/recurring` (CRUD)

**Commute — Corporate (Phase 2)** — `/commute/corporate/accounts`, `/commute/corporate/employees`, `/commute/corporate/stats`

**Commute — Wallet** — `/commute/wallet/balance`, `/commute/wallet/topup`, `/commute/wallet/transactions`

**Freight — Fleet (Phase 2)** — `/freight/fleet/register`, `/freight/fleet/trucks` (CRUD)

**Freight — Loads (Phase 2)** — `/freight/loads` (create/list), `/freight/loads/{id}`

**Freight — Empty Legs (Phase 2)** — `/freight/empty-legs` (create/list), `/freight/empty-legs/{id}`

**Freight — Matching (Phase 2)** — `/freight/matches`, `/freight/matches/{id}/negotiate`, `/freight/matches/{id}/confirm`

**Freight — Booking (Phase 2)** — `/freight/bookings/{id}`, `/freight/bookings/{id}/confirm-pickup`, `/freight/bookings/{id}/confirm-delivery`

**Safety (cross-cutting)** — `/safety/sos/trigger`, `/safety/sos/{id}/resolve`, `/safety/live-share/start`, `/safety/live-share/{id}/stop`, `/safety/trip-logs/{trip_id}`

**WebSocket channels** — `/ws/safety` (SOS + live location), `/ws/matching` (real-time match status updates)

---

## 9. Matching Engines (Kept Deliberately Separate)

| | Passenger Carpool Engine | Freight Matching Engine |
|---|---|---|
| Input | Trip legs (origin, destination, time window) | Loads + empty-leg listings |
| Core rule | Route overlap % + time-window proximity | Route overlap + capacity fit + date-window fit |
| Output | `carpool_matches` record, ranked candidates | `freight_matches` record, ranked candidates |
| Runs as | Sync for small candidate pools; async Celery job once volume grows | Async Celery job (freight matching is not latency-sensitive) |
| Upgrade path (Phase 3) | Replaced by ML-based matching once trip-history volume exists | Same — stays rule-based until real demand data justifies ML |

---

## 10. Environment Configuration

Configuration is environment-variable driven (`.env`, loaded via `pydantic-settings` on the backend and standard `process.env` / build-time `.env` on the frontend). No secrets are committed. Key variables to define:

**Backend:** `MONGO_URI`, `MONGO_DB_NAME`, `REDIS_URL`, `JWT_SECRET`, `JWT_EXPIRY_MINUTES`, `SMS_PROVIDER_API_KEY`, `ID_VERIFICATION_API_KEY`, `MAPS_API_KEY`, `PAYMENT_GATEWAY_API_KEY` (Phase 2), `FCM_SERVER_KEY`, `CORS_ALLOWED_ORIGINS`

**Frontend:** `REACT_APP_API_BASE_URL`, `REACT_APP_WS_BASE_URL`, `REACT_APP_MAPS_API_KEY`

---

## 11. Business Model Summary

| Revenue line | Vertical | Phase |
|---|---|---|
| Commission per matched freight load | Freight | 2 |
| Corporate commute management contracts | Passenger (B2B) | 2 |
| Carpool match transaction fee | Passenger | 2 (once real payments exist) |
| Freemium subscription (priority matching, pass features) | Passenger | 3 |
| Anonymized data products | Both | 3 |

**Avoid at launch:** monetizing the public-transport pass itself — fares are subsidized and price-sensitive.

---

## 12. Build Order (Phased) — This README's Scope

**Phase 1 — Passenger MVP**
Trip planner, carpool matching (rule-based), identity verification, SOS + live share, ride-code confirmation, trip logging, simulated wallet ledger.

**Phase 2 — Retention + Freight MVP** *(covered by this README)*
- Passenger: recurring auto-matching, real UPI payment integration, corporate/campus B2B dashboard.
- Freight (new, parallel, fully separate module): truck/fleet registration, empty-leg listing, load posting, load-to-truck matching, freight trust layer (vehicle docs, driver license, GST), manual/negotiated booking flow.

**Phase 3 — Scale** *(out of scope here)*
ML-based matching, real operator pass integration, multi-city expansion, insurance add-ons, women-safety-specific matching mode, anonymized data products, 24/7 safety support line.

---

## 13. Non-Functional Notes

- **Safety is not optional at MVP.** SOS, live trip sharing, identity verification, ride-code confirmation, and trip logging must all ship with Phase 1 — the product doc treats this as the one place "ship fast, iterate later" does not apply.
- **Matching logic isolation.** Passenger and freight matching engines must never share a "generic" engine, even though they look superficially similar (route overlap based) — their constraints (time-window vs date-window, no capacity constraint vs hard capacity constraint) diverge enough that a shared abstraction will slow both down.
- **Freight must launch fully-formed in Phase 2**, not as a stripped-down afterthought — it sits next to established incumbents (BlackBuck, Rivigo) and a half-built version would hurt credibility more than help it.
