"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Search, Signal, Wifi, Zap } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NETWORK_NODES } from "@/lib/mock-data";

export default function NetworkFinderPage() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("All");

  const filtered = NETWORK_NODES.filter((n) => {
    const matchesQuery =
      n.name.toLowerCase().includes(query.toLowerCase()) ||
      n.city.toLowerCase().includes(query.toLowerCase()) ||
      n.provider.toLowerCase().includes(query.toLowerCase());
    const matchesType = typeFilter === "All" || n.type === typeFilter;
    return matchesQuery && matchesType;
  });

  return (
    <AppShell
      title="Network Finder"
      subtitle="Discover authorized ISPs, Fiber Wi-Fi hubs, and 5G partner gateways"
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by city, provider, or gateway name..."
              className="pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", "Fiber Wi-Fi", "5G Gateway", "Public Mesh"].map((type) => (
              <Button
                key={type}
                size="sm"
                variant={typeFilter === type ? "default" : "outline"}
                onClick={() => setTypeFilter(type)}
              >
                {type}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((node) => (
            <Card key={node.id} className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <Badge variant="cyan">{node.type}</Badge>
                  <Badge
                    variant={node.status === "online" ? "success" : "warning"}
                  >
                    {node.status}
                  </Badge>
                </div>
                <h3 className="mt-3 font-heading text-lg font-bold text-[#0F172A]">
                  {node.name}
                </h3>
                <p className="text-xs font-medium text-slate-500">
                  {node.provider}
                </p>

                <div className="mt-4 space-y-2 text-xs text-slate-600">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    {node.city} • {node.address}
                  </p>
                  <p className="flex items-center gap-2">
                    <Signal className="h-3.5 w-3.5 text-emerald-500" />
                    {node.speedMbps} Mbps • {node.latencyMs}ms latency
                  </p>
                  <p className="flex items-center gap-2">
                    <Zap className="h-3.5 w-3.5 text-[#2563EB]" />
                    Rate: {node.rateMultiplier}x GB Credit • {node.uptimePercent}%
                    uptime
                  </p>
                </div>
              </div>

              <Link href="/connect" className="mt-5 block">
                <Button className="w-full" size="sm">
                  <Wifi className="h-4 w-4" />
                  Connect to Gateway
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
