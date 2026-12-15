# NetShare — System Architecture

**Version:** 1.0  
**Stack:** Next.js (App Router) + FastAPI + PostgreSQL + Redis + Docker

---

## 1. High-Level Architecture

```
+-------------------------------------------------------------------+
|                        Client Layer (Browser / PWA)               |
|         Next.js 16 (React 19, TypeScript, Tailwind CSS)           |
|     shadcn/ui components | Lucide Icons | Recharts Analytics      |
+---------------------------------+---------------------------------+
                                  | HTTPS / REST JSON (JWT Bearer)
                                  v
+-------------------------------------------------------------------+
|                      API Gateway / Backend Layer                  |
|                  Python 3.12+ / FastAPI + Uvicorn                 |
|   Auth & RBAC | Wallet Engine | P2P Transfers | Session Metering  |
+----------------+----------------------------------+---------------+
                 |                                  |
       SQLAlchemy (Async/Sync)               Redis-py (Cache / Locks)
                 |                                  |
                 v                                  v
+-------------------------------+  +--------------------------------+
|     PostgreSQL 16             |  |           Redis 7              |
|  - Users & Roles              |  |  - Active Session Metering     |
|  - Wallets & Ledger           |  |  - Rate Limiting & Idempotency |
|  - Networks & Gateways        |  |  - Network Directory Cache     |
|  - Usage Sessions             |  |  - Refresh Token Blacklist     |
+-------------------------------+  +--------------------------------+
                 ^
                 | RADIUS / Gateway Webhook (Future Phase)
+----------------+--------------------------------------------------+
|          Authorized ISP / Wi-Fi Partner Network Gateways          |
+-------------------------------------------------------------------+
```

---

## 2. Directory Structure

```text
INTERNET/
├── PROJECT_REQUIREMENTS.md
├── ARCHITECTURE.md
├── DATABASE_DESIGN.md
├── UI_UX_SPECIFICATION.md
├── DEVELOPMENT_ROADMAP.md
├── docker-compose.yml
├── .gitignore
├── backend/
│   ├── Dockerfile
│   ├── pyproject.toml / requirements.txt
│   ├── alembic.ini
│   ├── alembic/
│   │   └── versions/
│   └── app/
│       ├── main.py              # FastAPI entrypoint & CORS
│       ├── core/
│       │   ├── config.py        # Pydantic Settings
│       │   ├── database.py      # SQLAlchemy engine & session
│       │   └── redis.py         # Redis client helper
│       ├── models/              # SQLAlchemy ORM models
│       ├── schemas/             # Pydantic request/response schemas
│       └── api/
│           └── v1/
│               ├── router.py    # Aggregated v1 API router
│               ├── health.py    # Health & readiness checks
│               ├── auth.py      # Auth stubs/endpoints
│               ├── wallet.py    # Wallet & P2P transfer endpoints
│               └── networks.py  # Network finder & session endpoints
└── frontend/
    ├── Dockerfile
    ├── package.json
    ├── tsconfig.json
    └── src/
        ├── app/                 # Next.js App Router (13+ pages)
        ├── components/
        │   ├── ui/              # Reusable fintech UI primitives
        │   ├── layout/          # AppShell, Sidebar, Topbar, Footer
        │   └── charts/          # Recharts wrappers
        └── lib/
            ├── utils.ts         # Formatting & className helpers
            └── mock-data.ts     # Structured UI/UX data for Part 1
```

---

## 3. Core Architectural Principles

1. **Atomic Ledger Integrity:** Every wallet balance change must be recorded in `transactions` within the same PostgreSQL transaction (`SELECT ... FOR UPDATE` on the wallet row) to prevent double-spending.
2. **Decoupled Gateway Control Plane:** NetShare manages credit accounting and authorization tokens; partner ISPs/Wi-Fi routers enforce bandwidth and report consumption ticks.
3. **Clean Separation of Concerns:** FastAPI handles business logic and validation; Next.js App Router handles presentation, responsive layouts, and interactive analytics.
4. **Containerized Local Dev:** `docker-compose.yml` orchestrates PostgreSQL, Redis, FastAPI, and Next.js with consistent environment variables.
