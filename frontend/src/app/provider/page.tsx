import { DollarSign, Plus, Router, Users, Wifi } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NETWORK_NODES, PROVIDER_STATS } from "@/lib/mock-data";
import { formatCurrency, formatGB } from "@/lib/utils";

export default function ProviderDashboardPage() {
  return (
    <AppShell
      title="Network Provider Portal"
      subtitle={`${PROVIDER_STATS.providerName} — Gateway fleet & settlement earnings`}
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Online Gateways"
            value={`${PROVIDER_STATS.onlineNodes} / ${PROVIDER_STATS.totalNodes}`}
            change="99.9% fleet uptime"
            trend="up"
            icon={Router}
            accent="emerald"
          />
          <StatCard
            label="Connected Users"
            value={String(PROVIDER_STATS.connectedUsersNow)}
            change="Live active sessions"
            icon={Users}
            accent="blue"
          />
          <StatCard
            label="GB Served (30d)"
            value={formatGB(PROVIDER_STATS.gbServedMonth)}
            change="+9.2% vs last month"
            trend="up"
            icon={Wifi}
            accent="cyan"
          />
          <StatCard
            label="Pending Payout"
            value={formatCurrency(PROVIDER_STATS.pendingPayoutUsd)}
            change="Next settlement: Friday"
            icon={DollarSign}
            accent="navy"
          />
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Managed Network Gateways</CardTitle>
              <p className="text-xs text-slate-500">
                Real-time bandwidth, active connections, and credit multipliers
              </p>
            </div>
            <Button size="sm">
              <Plus className="h-4 w-4" />
              Register Gateway
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {NETWORK_NODES.map((node) => (
              <div
                key={node.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-heading font-bold text-[#0F172A]">
                      {node.name}
                    </p>
                    <Badge
                      variant={
                        node.status === "online" ? "success" : "warning"
                      }
                    >
                      {node.status}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {node.city} • {node.speedMbps} Mbps • {node.activeUsers}{" "}
                    active users
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-[#2563EB]">
                    Rate: {node.rateMultiplier}x GB
                  </span>
                  <Button variant="outline" size="sm">
                    Configure
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
