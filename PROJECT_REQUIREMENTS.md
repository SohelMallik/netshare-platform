# NetShare — Project Requirements Document (PRD)

**Platform Name:** NetShare — Internet Storage & Sharing Network (ISSN)  
**Tagline:** *Your Internet. Your Credits. Your Freedom.*  
**Version:** 1.0 (Part 1 — Setup & UI/UX Foundation)

---

## 1. Executive Summary

NetShare is a fintech-inspired digital utility platform that enables users to purchase, store, transfer, and redeem **Internet Credits (measured in GB)** across supported ISPs, Wi-Fi partners, and authorized network gateways.

> **Important Technical & Legal Clarification:**  
> GB credits on NetShare are **digital service credits**, not physically stored Internet data. Actual Internet connectivity is provisioned through authorized ISPs, Wi-Fi partners, and network gateways via secure session authorization and radius/gateway metering.

---

## 2. Target User Roles

1. **Standard User (Consumer)**
   - Registers, authenticates, and manages profile/security settings.
   - Purchases GB credit packages into a digital wallet.
   - Sends and receives GB credits peer-to-peer (P2P).
   - Discovers nearby/supported networks and initiates metered Internet sessions.
   - Monitors usage analytics, remaining GB balance, and transaction ledger.
2. **Network Provider (ISP / Wi-Fi Partner)**
   - Registers and manages hotspots/gateways.
   - Tracks active user sessions, bandwidth/GB consumption, and settlement earnings.
   - Configures pricing per GB and availability status.
3. **Platform Administrator**
   - Oversees platform health, total circulating GB credits, user accounts, and provider approvals.
   - Monitors fraud/anomaly flags, transaction audits, and system metrics.

---

## 3. Core Functional Requirements

### 3.1 Authentication & Account Management
- Email/password registration and login with JWT (Access + Refresh tokens).
- Role-based access control (`user`, `provider`, `admin`).
- Profile management, password updates, and 2FA/session preferences.

### 3.2 Digital GB Wallet & Ledger
- Each user has a primary GB Credit Wallet (`balance_gb`, `reserved_gb`).
- Immutable double-entry-style transaction ledger for all credit movements:
  - `PURCHASE` (Fiat/Payment -> GB Credits)
  - `TRANSFER_OUT` / `TRANSFER_IN` (P2P GB sharing)
  - `USAGE_DEBIT` (Active Internet session metering)
  - `REFUND` / `ADJUSTMENT`

### 3.3 Buy Credits
- Curated GB credit bundles (e.g., 5 GB, 20 GB, 50 GB, 100 GB) + custom amount calculator.
- Payment method selection (Card, UPI/Instant Bank, Wallet) with checkout summary.

### 3.4 Send & Receive Credits (P2P Sharing)
- Send GB credits by recipient email, username, or `@netshare` handle / QR code.
- Receive credits via shareable wallet ID, QR code, and incoming request links.
- Instant balance validation and atomic transfer execution.

### 3.5 Connect Internet & Network Finder
- **Network Finder:** Search and filter supported ISPs, public Wi-Fi partners, and 5G/Fiber gateways by city, speed, price/GB, and signal/uptime rating.
- **Connect Internet:** One-click session activation against a selected network, live session timer, real-time GB meter, and disconnect control.

### 3.6 Analytics & History
- **Usage Analytics:** Daily/weekly/monthly GB consumption charts, provider breakdown, and average session duration.
- **Transaction History:** Filterable, searchable, exportable ledger of purchases, transfers, and session debits.

### 3.7 Admin & Provider Dashboards
- **Admin Dashboard:** KPIs (Total Users, Active Sessions, Circulating GB, Revenue), provider approval queue, and audit logs.
- **Provider Dashboard:** Gateway status, connected users, GB served, and payout balance.

---

## 4. Non-Functional Requirements

- **Responsiveness:** Mobile-first, adaptive layouts across mobile (`<768px`), tablet (`768px–1024px`), and desktop (`>1024px`).
- **Security:** Password hashing (bcrypt/argon2), JWT auth, CORS restrictions, atomic DB transactions for wallet operations, and Redis rate limiting.
- **Performance:** Fast SSR/RSC initial loads in Next.js; Redis caching for network directory and session state.
- **Reliability:** Idempotent payment & transfer endpoints; Alembic-versioned PostgreSQL schema.
