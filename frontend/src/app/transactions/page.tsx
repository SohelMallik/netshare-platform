"use client";

import { useState } from "react";
import { Download, Search } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TRANSACTIONS } from "@/lib/mock-data";

export default function TransactionsPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");

  const filtered = TRANSACTIONS.filter((tx) => {
    const matchesSearch =
      tx.title.toLowerCase().includes(search.toLowerCase()) ||
      tx.reference.toLowerCase().includes(search.toLowerCase()) ||
      tx.counterparty.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "ALL" || tx.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <AppShell
      title="Transaction History"
      subtitle="Immutable ledger of GB credit purchases, P2P transfers, and gateway debits"
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reference, title, or handle..."
              className="pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {["ALL", "PURCHASE", "TRANSFER_IN", "TRANSFER_OUT", "USAGE_DEBIT"].map(
              (type) => (
                <Button
                  key={type}
                  size="sm"
                  variant={typeFilter === type ? "default" : "outline"}
                  onClick={() => setTypeFilter(type)}
                >
                  {type.replace("_", " ")}
                </Button>
              )
            )}
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
          </div>
        </div>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Reference</th>
                  <th className="px-5 py-3.5">Activity</th>
                  <th className="px-5 py-3.5">Counterparty</th>
                  <th className="px-5 py-3.5">Timestamp</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4 font-mono text-xs text-slate-500">
                      {tx.reference}
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#0F172A]">
                      {tx.title}
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {tx.counterparty}
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-500 tabular-nums">
                      {tx.timestamp}
                    </td>
                    <td className="px-5 py-4">
                      <Badge
                        variant={
                          tx.status === "completed" ? "success" : "warning"
                        }
                      >
                        {tx.status}
                      </Badge>
                    </td>
                    <td
                      className={`px-5 py-4 text-right font-heading font-bold tabular-nums ${
                        tx.amountGb > 0 ? "text-emerald-600" : "text-[#0F172A]"
                      }`}
                    >
                      {tx.amountGb > 0 ? "+" : ""}
                      {tx.amountGb.toFixed(2)} GB
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
