# NetShare — UI/UX Design Specification

**Brand:** NetShare  
**Tagline:** *Your Internet. Your Credits. Your Freedom.*  
**Design Language:** Modern Fintech Utility (clean, high-trust, data-dense yet breathable)

---

## 1. Color System

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Primary Blue** | `#2563EB` | Primary CTAs, active nav states, brand accents |
| **Deep Navy** | `#0F172A` | Primary headings, dark cards, sidebar/hero contrast |
| **Cyan Accent** | `#06B6D4` | Live connection pulses, secondary data series, badges |
| **Background** | `#F8FAFC` | App canvas background |
| **Surface / Card** | `#FFFFFF` | Elevated cards with `1px solid #E2E8F0` border |
| **Muted Text** | `#64748B` | Captions, axis labels, helper text |
| **Success** | `#10B981` | Completed transactions, online gateways |
| **Warning** | `#F59E0B` | Low GB balance alerts, degraded nodes |
| **Danger** | `#EF4444` | Failed payments, offline nodes, disconnect actions |

---

## 2. Typography

- **Primary Font:** `Plus Jakarta Sans` (headings & display metrics) + `Inter` (UI body & tables) via `next/font/google`.
- **Tabular Numerals:** `tabular-nums` applied to all GB balances, prices, speeds, and timestamps for clean vertical alignment.

---

## 3. Layout & Navigation Architecture

### 3.1 Public Pages
- **Landing Page (`/`):** Sticky glassmorphic navbar, hero with interactive GB credit card preview, 3-step "How It Works", transparent disclaimer on digital service credits vs. authorized ISP gateways, pricing preview, and footer.
- **Auth Pages (`/login`, `/register`):** Split-screen fintech layout (brand value prop panel on left, clean form card on right).

### 3.2 Authenticated App Shell
- **Desktop (`>=1024px`):** Fixed 256px left sidebar (`#0F172A` or crisp light rail with role switcher), sticky 64px topbar with quick "Buy GB" & "Connect" actions, main scrollable canvas (`#F8FAFC`).
- **Tablet & Mobile (`<1024px`):** Collapsible slide-over drawer + bottom quick-action bar on mobile for Dashboard, Wallet, Connect, and Send.

---

## 4. Page Inventory (13 Core Views)

1. **Landing Page (`/`)** — Marketing, value prop, live credit calculator, partner network showcase.
2. **Login (`/login`)** — Email/password, remember me, demo quick-fill.
3. **Register (`/register`)** — Account creation with role selection (User / Provider).
4. **User Dashboard (`/dashboard`)** — GB balance hero card, active connection status, quick actions (Buy, Send, Connect), 7-day usage chart, recent transactions.
5. **Wallet (`/wallet`)** — Detailed balance breakdown (Available vs. Reserved GB), wallet ID/QR, linked payment methods, recent ledger.
6. **Buy Credits (`/buy-credits`)** — Tiered GB packages + custom GB slider, instant price calculation, payment method selector.
7. **Send & Receive Credits (`/send-receive`)** — Tabbed P2P transfer form (Send GB by `@handle`/email) & Receive view (shareable `@handle`, QR code, copyable link).
8. **Connect Internet (`/connect`)** — Active session controller, live speed/data meter, quick-switch authorized network list.
9. **Network Finder (`/networks`)** — Searchable directory of ISP/Wi-Fi gateways with filters (City, Type, Speed, Status).
10. **Usage Analytics (`/analytics`)** — Recharts area/bar/donut visualizations of daily GB usage, peak hours, and network breakdown.
11. **Transaction History (`/transactions`)** — Full filterable & searchable ledger with type badges and receipt drawer/modal.
12. **Profile & Settings (`/settings`)** — Profile details, security/2FA toggles, low-balance alert thresholds, API/device sessions.
13. **Admin Dashboard (`/admin`)** — Platform KPIs, circulating GB supply, provider approval table, system health.
14. **Network Provider Dashboard (`/provider`)** — Gateway fleet management, live connected users, GB served, and settlement payout summary.
