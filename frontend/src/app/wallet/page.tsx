import Link from "next/link";
import {
  Copy,
  CreditCard,
  Lock,
  Plus,
  QrCode,
  Send,
  ShieldCheck,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CURRENT_USER, TRANSACTIONS } from "@/lib/mock-data";
import { formatCurrency, formatGB } from "@/lib/utils";

export default function WalletPage() {
  return (
    <AppShell
      title="Digital GB Wallet"
      subtitle="Store, reserve, and audit your Internet service credits"
    >
      <div className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="bg-[#0F172A] p-6 text-white lg:col-span-2">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Total Available Balance
                </p>
                <p className="mt-2 font-heading text-4xl font-extrabold tabular-nums">
                  {formatGB(CURRENT_USER.balanceGb)}
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  Equivalent value:{" "}
                  {formatCurrency(
                    CURRENT_USER.balanceGb * CURRENT_USER.ratePerGbUsd
                  )}
                </p>
              </div>
              <Badge className="border-emerald-400/30 bg-emerald-400/15 text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Ledger Verified
              </Badge>
            </div>

            <div className="mt-6 grid gap-4 border-t border-slate-800 pt-5 sm:grid-cols-3">
              <div>
                <p className="text-xs text-slate-400">Wallet ID</p>
                <p className="mt-1 flex items-center gap-1.5 font-mono text-xs font-semibold text-white">
                  {CURRENT_USER.walletId}
                  <Copy className="h-3.5 w-3.5 text-slate-400" />
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Reserved (Active Session)</p>
                <p className="mt-1 font-heading text-sm font-bold text-cyan-300 tabular-nums">
                  {formatGB(CURRENT_USER.reservedGb)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Transfer Handle</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {CURRENT_USER.handle}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/buy-credits">
                <Button>
                  <Plus className="h-4 w-4" />
                  Top Up GB
                </Button>
              </Link>
              <Link href="/send-receive">
                <Button variant="cyan">
                  <Send className="h-4 w-4" />
                  Transfer Credits
                </Button>
              </Link>
            </div>
          </Card>

          <Card className="flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between">
                <CardTitle>Receive via QR</CardTitle>
                <QrCode className="h-5 w-5 text-[#2563EB]" />
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Share your handle or QR code to receive instant GB credits.
              </p>
              <div className="my-5 flex h-32 items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50">
                <div className="text-center">
                  <QrCode className="mx-auto h-12 w-12 text-[#0F172A]" />
                  <p className="mt-1 text-xs font-semibold text-slate-600">
                    {CURRENT_USER.handle}
                  </p>
                </div>
              </div>
            </div>
            <Link href="/send-receive">
              <Button variant="outline" className="w-full" size="sm">
                Open Receive Tools
              </Button>
            </Link>
          </Card>
        </div>

        {/* Linked Payment Methods & Recent Ledger */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Payment Methods</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3.5">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-[#2563EB]" />
                  <div>
                    <p className="text-sm font-semibold">Visa •••• 4242</p>
                    <p className="text-xs text-slate-500">Expires 09/28</p>
                  </div>
                </div>
                <Badge>Default</Badge>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
                <Lock className="h-4 w-4 shrink-0 text-slate-400" />
                GB credits are digital service credits, non-transferable to fiat.
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Wallet Ledger</CardTitle>
              <Link
                href="/transactions"
                className="text-xs font-semibold text-[#2563EB] hover:underline"
              >
                Full History
              </Link>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {TRANSACTIONS.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A]">
                      {tx.title}
                    </p>
                    <p className="text-xs text-slate-500">
                      {tx.reference} • {tx.timestamp}
                    </p>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-heading text-sm font-bold tabular-nums ${
                        tx.amountGb > 0 ? "text-emerald-600" : "text-[#0F172A]"
                      }`}
                    >
                      {tx.amountGb > 0 ? "+" : ""}
                      {tx.amountGb.toFixed(2)} GB
                    </p>
                    <Badge
                      variant={
                        tx.status === "completed" ? "success" : "warning"
                      }
                    >
                      {tx.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
