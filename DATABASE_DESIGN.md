# NetShare — Database Design

**Database:** PostgreSQL 16  
**ORM:** SQLAlchemy 2.0  
**Migrations:** Alembic

---

## 1. Entity-Relationship Overview

```
users (1) ────── (1) wallets
  │                   │
  │ (1:N)             │ (1:N)
  ▼                   ▼
internet_sessions   transactions
  ▲
  │ (N:1)
networks (N) ──── (1) users (provider_id)
```

---

## 2. Core Tables

### 2.1 `users`
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | PK | Unique user identifier |
| `email` | `VARCHAR(255)` | UNIQUE, NOT NULL | Login email |
| `username` | `VARCHAR(64)` | UNIQUE, NOT NULL | `@handle` for P2P transfers |
| `full_name` | `VARCHAR(120)` | NOT NULL | Display name |
| `hashed_password` | `VARCHAR(255)` | NOT NULL | Bcrypt/Argon2 hash |
| `role` | `VARCHAR(20)` | NOT NULL, DEFAULT `'user'` | `user`, `provider`, `admin` |
| `is_active` | `BOOLEAN` | DEFAULT `true` | Account status |
| `created_at` | `TIMESTAMPTZ` | DEFAULT `now()` | Creation timestamp |

### 2.2 `wallets`
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | PK | Wallet identifier |
| `user_id` | `UUID` | FK -> `users.id`, UNIQUE | Owner |
| `balance_gb` | `NUMERIC(12, 4)` | NOT NULL, DEFAULT `0` | Available GB credits |
| `reserved_gb` | `NUMERIC(12, 4)` | NOT NULL, DEFAULT `0` | Credits held for active session |
| `updated_at` | `TIMESTAMPTZ` | DEFAULT `now()` | Last balance update |

### 2.3 `transactions`
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | PK | Transaction ID |
| `wallet_id` | `UUID` | FK -> `wallets.id` | Affected wallet |
| `type` | `VARCHAR(24)` | NOT NULL | `PURCHASE`, `TRANSFER_IN`, `TRANSFER_OUT`, `USAGE_DEBIT`, `REFUND` |
| `amount_gb` | `NUMERIC(12, 4)` | NOT NULL | Positive credit delta |
| `fiat_amount` | `NUMERIC(12, 2)` | NULLABLE | Fiat cost (for purchases) |
| `currency` | `VARCHAR(3)` | DEFAULT `'USD'` | Fiat currency |
| `counterparty_id` | `UUID` | FK -> `users.id`, NULLABLE | Sender/receiver for P2P |
| `reference_code` | `VARCHAR(64)` | UNIQUE, NOT NULL | Idempotency / receipt ref |
| `status` | `VARCHAR(20)` | DEFAULT `'completed'` | `pending`, `completed`, `failed` |
| `created_at` | `TIMESTAMPTZ` | DEFAULT `now()` | Ledger timestamp |

### 2.4 `networks`
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | PK | Network gateway ID |
| `provider_id` | `UUID` | FK -> `users.id` | Partner ISP/Provider |
| `name` | `VARCHAR(120)` | NOT NULL | Hotspot / ISP display name |
| `network_type` | `VARCHAR(32)` | NOT NULL | `Fiber Wi-Fi`, `5G Gateway`, `Public Mesh` |
| `city` | `VARCHAR(80)` | NOT NULL | Location city |
| `address` | `VARCHAR(255)` | NOT NULL | Physical/zone address |
| `speed_mbps` | `INTEGER` | NOT NULL | Advertised throughput |
| `rate_gb_multiplier` | `NUMERIC(6, 2)` | DEFAULT `1.00` | Credit consumption rate |
| `status` | `VARCHAR(20)` | DEFAULT `'online'` | `online`, `degraded`, `offline` |

### 2.5 `internet_sessions`
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | PK | Session ID |
| `user_id` | `UUID` | FK -> `users.id` | Connected user |
| `network_id` | `UUID` | FK -> `networks.id` | Connected network |
| `gb_used` | `NUMERIC(12, 4)` | DEFAULT `0` | Metered consumption |
| `status` | `VARCHAR(20)` | DEFAULT `'active'` | `active`, `disconnected`, `expired` |
| `started_at` | `TIMESTAMPTZ` | DEFAULT `now()` | Session start |
| `ended_at` | `TIMESTAMPTZ` | NULLABLE | Session end |

---

## 3. Indexing Strategy
- `idx_transactions_wallet_created` on `transactions(wallet_id, created_at DESC)`
- `idx_networks_city_status` on `networks(city, status)`
- `idx_sessions_user_status` on `internet_sessions(user_id, status)`
