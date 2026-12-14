# NetShare — Development Roadmap

---

## Phase 1: Project Setup + UI/UX Design (Current — Part 1)
- [x] Workspace inspection & tooling verification.
- [x] Architecture, Requirements, Database, and UI/UX documentation.
- [x] Docker Compose setup (PostgreSQL, Redis, FastAPI, Next.js).
- [x] FastAPI backend skeleton with SQLAlchemy, Alembic config, and health/stub routes.
- [x] Next.js + TypeScript + Tailwind CSS + shadcn/ui-style component library + Recharts.
- [x] Complete responsive UI implementation for all 13+ core pages.

## Phase 2: Authentication, Database Migrations & Wallet Core
- [ ] Generate initial Alembic migration for `users`, `wallets`, `transactions`, `networks`, `internet_sessions`.
- [ ] Implement JWT registration, login, refresh token rotation, and RBAC middleware.
- [ ] Implement atomic Wallet & Ledger service (`SELECT FOR UPDATE`).
- [ ] Connect frontend Auth, Dashboard, and Wallet pages to live FastAPI endpoints.

## Phase 3: P2P Transfers & Buy Credits Integration
- [ ] Implement P2P GB transfer endpoint with idempotency keys in Redis.
- [ ] Integrate payment gateway sandbox (Stripe / Razorpay test mode) for buying GB credits.
- [ ] Real-time transaction receipts and CSV export.

## Phase 4: Network Gateway Control Plane & Live Metering
- [ ] Build Network Finder search & Redis geo/city caching.
- [ ] Implement Session Start / Heartbeat / Disconnect metering endpoints.
- [ ] Integrate WebSocket or SSE for live GB consumption updates on `/connect`.

## Phase 5: Admin, Provider Portals & Production Hardening
- [ ] Provider onboarding & gateway approval workflow in `/admin`.
- [ ] Provider settlement & payout reports in `/provider`.
- [ ] Automated test suite (Pytest + Playwright), CI/CD pipeline, and deployment.
