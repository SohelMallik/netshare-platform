import Link from "next/link";
import {
  Activity,
  ArrowDownLeft,
  ArrowUpRight,
  Compass,
  CreditCard,
  Send,
  Wallet,
  Wifi,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WeeklyUsageChart } from "@/components/charts/usage-charts";
import { CURRENT_USER, TRANSACTIONS } from "@/lib/mock-data";
import { formatCurrency, formatGB } from "@/lib/utils";

export default function DashboardPage() {
  return (
    <AppShell
      title={`Welcome back, ${CURRENT_USER.name}`}
      subtitle="Manage your GB credits, active connections, and P2P transfers"
    >
      <div className="space-y-6">
        {/* Top Hero + Quick Actions */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] p-6 text-white lg:col-span-2">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <Badge className="border-cyan-400/30 bg-cyan-400/15 text-cyan-300">
                  Available Credit Balance
                </Badge>
                <p className="mt-3 font-heading text-4xl font-extrabold tracking-tight tabular-nums">
                  {formatGB(CURRENT_USER.balanceGb)}
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  Est. Value:{" "}
                  {formatCurrency(
                    CURRENT_USER.balanceGb * CURRENT_USER.ratePerGbUsd
                  )}{" "}
                  • Reserved: {formatGB(CURRENT_USER.reservedGb)}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link href="/buy-credits">
                  <Button>
                    <CreditCard className="h-4 w-4" />
                    Buy GB
                  </Button>
                </Link>
                <Link href="/send-receive">
                  <Button variant="cyan">
                    <Send className="h-4 w-4" />
                    Send GB
                  </Button>
                </Link>
                <Link href="/connect">
                  <Button
                    variant="outline"
                    className="border-slate-600 bg-slate-800/70 text-white hover:bg-slate-700"
                  >
                    <Wifi className="h-4 w-4 text-emerald-400" />
                    Connect
                  </Button>
                </Link>
              </div>
            </div>
          </Card>

          <Card className="flex flex-col justify-between p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Active Gateway
              </span>
              <Badge variant="success">Connected</Badge>
            </div>
            <div className="my-3">
              <p className="font-heading text-lg font-bold text-[#0F172A]">
                MetroFiber Hub — Downtown
              </p>
              <p className="text-xs text-slate-500">
                850 Mbps • 8ms latency • 1.0x rate
              </p>
            </div>
            <Link href="/connect">
              <Button variant="outline" className="w-full" size="sm">
                Manage Session
              </Button>
            </Link>
          </Card>
        </div>

        {/* KPI Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Wallet Balance"
            value={formatGB(CURRENT_USER.balanceGb)}
            change="+15.0 GB received this week"
            trend="up"
            icon={Wallet}
            accent="blue"
          />
          <StatCard
            label="30-Day Usage"
            value={formatGB(CURRENT_USER.monthlySpentGb)}
            change="1.28 GB daily average"
            icon={Activity}
            accent="cyan"
          />
          <StatCard
            label="Credits Shared"
            value={formatGB(CURRENT_USER.monthlySharedGb)}
            change="Across 3 recipients"
            icon={Send}
            accent="navy"
          />
          <StatCard
            label="Nearby Gateways"
            value="14 Online"
            change="Fastest: 920 Mbps"
            trend="up"
            icon={Compass}
            accent="emerald"
          />
        </div>

        {/* Chart + Recent Ledger */}
        <div className="grid gap-6 lg:grid-cols-5">
          <Card className="lg:col-span-3">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Weekly GB Activity</CardTitle>
                <p className="text-xs text-slate-500">
                  Internet consumed vs. peer-to-peer credits shared
                </p>
              </div>
              <Link
                href="/analytics"
                className="text-xs font-semibold text-[#2563EB] hover:underline"
              >
                Full Analytics
              </Link>
            </CardHeader>
            <CardContent>
              <WeeklyUsageChart />
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Activity</CardTitle>
              <Link
                href="/transactions"
                className="text-xs font-semibold text-[#2563EB] hover:underline"
              >
                View All
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {TRANSACTIONS.slice(0, 5).map((tx) => {
                const positive = tx.amountGb > 0;
                return (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between rounded-xl border border-slate-100 p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                          positive
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {positive ? (
                          <ArrowDownLeft className="h-4 w-4" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#0F172A]">
                          {tx.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          {tx.counterparty}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`font-heading text-sm font-bold tabular-nums ${
                        positive ? "text-emerald-600" : "text-[#0F172A]"
                      }`}
                    >
                      {positive ? "+" : ""}
                      {tx.amountGb.toFixed(2)} GB
                    </span>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
