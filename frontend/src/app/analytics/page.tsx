import { Activity, Clock, Download, Wifi } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import {
  NetworkBreakdownChart,
  UsageBarChart,
  WeeklyUsageChart,
} from "@/components/charts/usage-charts";
import { NETWORK_BREAKDOWN_DATA } from "@/lib/mock-data";

export default function AnalyticsPage() {
  return (
    <AppShell
      title="Usage Analytics"
      subtitle="Monitor daily GB consumption, sharing trends, and gateway efficiency"
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="This Week Consumed"
            value="38.40 GB"
            change="-12% vs last week"
            trend="up"
            icon={Activity}
            accent="blue"
          />
          <StatCard
            label="Avg. Download Speed"
            value="712 Mbps"
            change="Across 3 gateways"
            icon={Download}
            accent="cyan"
          />
          <StatCard
            label="Avg. Session Time"
            value="2h 18m"
            change="18 sessions logged"
            icon={Clock}
            accent="navy"
          />
          <StatCard
            label="Primary Network"
            value="Fiber Wi-Fi"
            change="58% of total GB"
            icon={Wifi}
            accent="emerald"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Daily Consumption vs. Shared Credits</CardTitle>
            </CardHeader>
            <CardContent>
              <UsageBarChart />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Usage by Network Type</CardTitle>
            </CardHeader>
            <CardContent>
              <NetworkBreakdownChart />
              <div className="mt-4 space-y-2">
                {NETWORK_BREAKDOWN_DATA.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="flex items-center gap-2 font-medium text-slate-700">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.name}
                    </span>
                    <span className="font-heading font-bold tabular-nums">
                      {item.value}%
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>7-Day Trend Curve</CardTitle>
          </CardHeader>
          <CardContent>
            <WeeklyUsageChart />
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
