export interface NetworkNode {
  id: string;
  name: string;
  provider: string;
  type: "Fiber Wi-Fi" | "5G Gateway" | "Public Mesh";
  city: string;
  address: string;
  distanceKm: number;
  speedMbps: number;
  latencyMs: number;
  rateMultiplier: number;
  status: "online" | "degraded" | "offline";
  activeUsers: number;
  uptimePercent: number;
}

export interface TransactionItem {
  id: string;
  reference: string;
  type: "PURCHASE" | "TRANSFER_IN" | "TRANSFER_OUT" | "USAGE_DEBIT";
  title: string;
  counterparty: string;
  amountGb: number;
  fiatAmount?: number;
  status: "completed" | "pending" | "failed";
  timestamp: string;
}

export const CURRENT_USER = {
  name: "Alex Rivera",
  handle: "@alex.rivera",
  email: "alex.rivera@netshare.io",
  walletId: "NS-WLT-8841-2904",
  balanceGb: 142.85,
  reservedGb: 4.5,
  monthlySpentGb: 38.4,
  monthlySharedGb: 15.0,
  ratePerGbUsd: 1.25,
};

export const CREDIT_PACKAGES = [
  {
    id: "pkg-5",
    name: "Starter Pass",
    gb: 5,
    priceUsd: 6.5,
    pricePerGb: 1.3,
    badge: "Quick Top-up",
    description: "Ideal for weekend travel or backup hotspot access.",
  },
  {
    id: "pkg-20",
    name: "Commuter Pack",
    gb: 20,
    priceUsd: 24.0,
    pricePerGb: 1.2,
    badge: "Popular",
    description: "Balanced monthly credits for remote work and cafes.",
    highlighted: true,
  },
  {
    id: "pkg-50",
    name: "Pro Nomad",
    gb: 50,
    priceUsd: 55.0,
    pricePerGb: 1.1,
    badge: "Best Value",
    description: "High-capacity credits for heavy streaming & sharing.",
  },
  {
    id: "pkg-100",
    name: "Team Vault",
    gb: 100,
    priceUsd: 99.0,
    pricePerGb: 0.99,
    badge: "Lowest Rate",
    description: "Store in wallet and distribute GB credits to your team.",
  },
];

export const NETWORK_NODES: NetworkNode[] = [
  {
    id: "net-1",
    name: "MetroFiber Hub — Downtown",
    provider: "MetroFiber ISP",
    type: "Fiber Wi-Fi",
    city: "San Francisco",
    address: "450 Market St, Suite 200",
    distanceKm: 0.4,
    speedMbps: 850,
    latencyMs: 8,
    rateMultiplier: 1.0,
    status: "online",
    activeUsers: 128,
    uptimePercent: 99.94,
  },
  {
    id: "net-2",
    name: "SkyLink 5G Gateway",
    provider: "SkyLink Wireless",
    type: "5G Gateway",
    city: "San Francisco",
    address: "Mission & 4th Transit Plaza",
    distanceKm: 1.1,
    speedMbps: 620,
    latencyMs: 14,
    rateMultiplier: 1.1,
    status: "online",
    activeUsers: 84,
    uptimePercent: 99.7,
  },
  {
    id: "net-3",
    name: "CivicMesh Public Node #14",
    provider: "BayArea Mesh Co-op",
    type: "Public Mesh",
    city: "Oakland",
    address: "14th St & Broadway",
    distanceKm: 4.8,
    speedMbps: 240,
    latencyMs: 22,
    rateMultiplier: 0.85,
    status: "online",
    activeUsers: 49,
    uptimePercent: 98.9,
  },
  {
    id: "net-4",
    name: "AeroPort Concourse Wi-Fi",
    provider: "AeroNet Partners",
    type: "Fiber Wi-Fi",
    city: "San Jose",
    address: "Terminal B, Gate 12–24",
    distanceKm: 12.5,
    speedMbps: 540,
    latencyMs: 16,
    rateMultiplier: 1.25,
    status: "degraded",
    activeUsers: 312,
    uptimePercent: 97.4,
  },
  {
    id: "net-5",
    name: "Horizon 5G Enterprise",
    provider: "Horizon Telecom",
    type: "5G Gateway",
    city: "New York",
    address: "Bryant Park South Concourse",
    distanceKm: 2.3,
    speedMbps: 920,
    latencyMs: 9,
    rateMultiplier: 1.0,
    status: "online",
    activeUsers: 190,
    uptimePercent: 99.98,
  },
];

export const TRANSACTIONS: TransactionItem[] = [
  {
    id: "tx-1",
    reference: "NS-2026-99412",
    type: "PURCHASE",
    title: "Purchased Pro Nomad Pack",
    counterparty: "Visa •••• 4242",
    amountGb: 50.0,
    fiatAmount: 55.0,
    status: "completed",
    timestamp: "2026-12-14 14:22",
  },
  {
    id: "tx-2",
    reference: "NS-2026-99380",
    type: "USAGE_DEBIT",
    title: "Session: MetroFiber Hub — Downtown",
    counterparty: "MetroFiber ISP",
    amountGb: -3.45,
    status: "completed",
    timestamp: "2026-12-14 11:05",
  },
  {
    id: "tx-3",
    reference: "NS-2026-99214",
    type: "TRANSFER_OUT",
    title: "Sent GB Credits",
    counterparty: "@maya.chen",
    amountGb: -10.0,
    status: "completed",
    timestamp: "2026-12-13 19:40",
  },
  {
    id: "tx-4",
    reference: "NS-2026-99105",
    type: "TRANSFER_IN",
    title: "Received GB Credits",
    counterparty: "@liam.okafor",
    amountGb: 15.0,
    status: "completed",
    timestamp: "2026-12-12 09:15",
  },
  {
    id: "tx-5",
    reference: "NS-2026-98977",
    type: "USAGE_DEBIT",
    title: "Session: SkyLink 5G Gateway",
    counterparty: "SkyLink Wireless",
    amountGb: -6.2,
    status: "completed",
    timestamp: "2026-12-11 16:50",
  },
  {
    id: "tx-6",
    reference: "NS-2026-98810",
    type: "PURCHASE",
    title: "Purchased Commuter Pack",
    counterparty: "Apple Pay",
    amountGb: 20.0,
    fiatAmount: 24.0,
    status: "pending",
    timestamp: "2026-12-10 08:30",
  },
];

export const WEEKLY_USAGE_DATA = [
  { day: "Mon", usedGb: 4.2, sharedGb: 2.0 },
  { day: "Tue", usedGb: 6.8, sharedGb: 0.0 },
  { day: "Wed", usedGb: 5.1, sharedGb: 5.0 },
  { day: "Thu", usedGb: 8.4, sharedGb: 0.0 },
  { day: "Fri", usedGb: 7.2, sharedGb: 10.0 },
  { day: "Sat", usedGb: 3.9, sharedGb: 0.0 },
  { day: "Sun", usedGb: 2.8, sharedGb: 3.0 },
];

export const NETWORK_BREAKDOWN_DATA = [
  { name: "Fiber Wi-Fi", value: 58, color: "#2563EB" },
  { name: "5G Gateway", value: 29, color: "#06B6D4" },
  { name: "Public Mesh", value: 13, color: "#0F172A" },
];

export const ADMIN_METRICS = {
  totalUsers: "48,920",
  circulatingGb: "1,420,850 GB",
  activeSessions: "6,412",
  monthlyRevenue: "$184,320",
  pendingProviders: [
    {
      id: "prov-1",
      company: "PacificWave Fiber",
      city: "Seattle, WA",
      nodes: 18,
      submitted: "2 hours ago",
      status: "Pending Review",
    },
    {
      id: "prov-2",
      company: "UrbanMesh Collective",
      city: "Austin, TX",
      nodes: 9,
      submitted: "1 day ago",
      status: "Pending Review",
    },
    {
      id: "prov-3",
      company: "Velox 5G Transit",
      city: "Chicago, IL",
      nodes: 34,
      submitted: "2 days ago",
      status: "Verified",
    },
  ],
};

export const PROVIDER_STATS = {
  providerName: "MetroFiber ISP",
  totalNodes: 24,
  onlineNodes: 23,
  gbServedMonth: 18420.5,
  pendingPayoutUsd: 16578.45,
  connectedUsersNow: 412,
};
