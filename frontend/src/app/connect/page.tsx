"use client";

import { useState } from "react";
import { Power, ShieldCheck, Signal, Wifi, Zap } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CURRENT_USER, NETWORK_NODES } from "@/lib/mock-data";
import { formatGB } from "@/lib/utils";

export default function ConnectInternetPage() {
  const [activeNodeId, setActiveNodeId] = useState(NETWORK_NODES[0].id);
  const [connected, setConnected] = useState(true);

  const activeNode =
    NETWORK_NODES.find((n) => n.id === activeNodeId) ?? NETWORK_NODES[0];

  return (
    <AppShell
      title="Connect Internet"
      subtitle="Authorize your device on supported ISP and Wi-Fi partner gateways"
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="bg-[#0F172A] p-6 text-white lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                  connected
                    ? "bg-emerald-500/20 text-emerald-400"
                    : "bg-slate-800 text-slate-400"
                }`}
              >
                <Wifi className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  {connected ? "Active Gateway Session" : "Session Paused"}
                </p>
                <h2 className="font-heading text-xl font-bold">
                  {activeNode.name}
                </h2>
              </div>
            </div>
            <Badge variant={connected ? "success" : "neutral"}>
              {connected ? "Connected" : "Disconnected"}
            </Badge>
          </div>

          <div className="mt-6 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:grid-cols-3">
            <div>
              <p className="text-xs text-slate-400">Speed</p>
              <p className="mt-1 font-heading text-xl font-bold tabular-nums">
                {connected ? `${activeNode.speedMbps} Mbps` : "0 Mbps"}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Session Metered</p>
              <p className="mt-1 font-heading text-xl font-bold text-cyan-300 tabular-nums">
                {connected ? "1.42 GB" : "0.00 GB"}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Wallet Remaining</p>
              <p className="mt-1 font-heading text-xl font-bold tabular-nums">
                {formatGB(CURRENT_USER.balanceGb)}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="h-4 w-4 text-[#06B6D4]" />
              Authorized via {activeNode.provider} • Rate:{" "}
              {activeNode.rateMultiplier}x GB
            </p>
            <Button
              variant={connected ? "danger" : "cyan"}
              size="lg"
              onClick={() => setConnected(!connected)}
            >
              <Power className="h-4 w-4" />
              {connected ? "Disconnect Session" : "Connect Now"}
            </Button>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Switch Gateway</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {NETWORK_NODES.slice(0, 4).map((node) => {
              const isSelected = node.id === activeNodeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => {
                    setActiveNodeId(node.id);
                    setConnected(true);
                  }}
                  className={`w-full rounded-xl border p-3.5 text-left transition cursor-pointer ${
                    isSelected
                      ? "border-[#2563EB] bg-blue-50/50"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#0F172A]">
                      {node.name}
                    </span>
                    <Signal className="h-4 w-4 text-emerald-500" />
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                    <span>
                      {node.type} • {node.speedMbps} Mbps
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#2563EB]">
                      <Zap className="h-3 w-3" /> {node.rateMultiplier}x
                    </span>
                  </div>
                </button>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
