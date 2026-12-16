import { Activity, Building2, DollarSign, ShieldCheck, Users } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ADMIN_METRICS } from "@/lib/mock-data";

export default function AdminDashboardPage() {
  return (
    <AppShell
      title="Admin Console"
      subtitle="Platform-wide credit supply, ISP partner approvals, and compliance"
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Users"
            value={ADMIN_METRICS.totalUsers}
            change="+1,240 this month"
            trend="up"
            icon={Users}
            accent="blue"
          />
          <StatCard
            label="Circulating Credits"
            value={ADMIN_METRICS.circulatingGb}
            change="100% ledger backed"
            icon={ShieldCheck}
            accent="cyan"
          />
          <StatCard
            label="Active Sessions"
            value={ADMIN_METRICS.activeSessions}
            change="Across 142 partner nodes"
            icon={Activity}
            accent="emerald"
          />
          <StatCard
            label="Monthly Volume"
            value={ADMIN_METRICS.monthlyRevenue}
            change="+18.4% MoM"
            trend="up"
            icon={DollarSign}
            accent="navy"
          />
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Building2 className="h-5 w-5 text-[#2563EB]" />
              <CardTitle>Network Provider Onboarding Queue</CardTitle>
            </div>
            <Badge>2 Pending</Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {ADMIN_METRICS.pendingProviders.map((prov) => (
              <div
                key={prov.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-heading font-bold text-[#0F172A]">
                    {prov.company}
                  </p>
                  <p className="text-xs text-slate-500">
                    {prov.city} • {prov.nodes} gateways • Submitted{" "}
                    {prov.submitted}
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <Badge
                    variant={
                      prov.status === "Verified" ? "success" : "warning"
                    }
                  >
                    {prov.status}
                  </Badge>
                  {prov.status !== "Verified" && (
                    <Button size="sm">Approve Partner</Button>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
