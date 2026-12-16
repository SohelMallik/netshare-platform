"use client";

import { useState } from "react";
import { Check, CreditCard, ShieldCheck, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CREDIT_PACKAGES } from "@/lib/mock-data";
import { cn, formatCurrency } from "@/lib/utils";

export default function BuyCreditsPage() {
  const [selectedId, setSelectedId] = useState("pkg-20");
  const [customGb, setCustomGb] = useState(35);
  const [useCustom, setUseCustom] = useState(false);
  const [purchased, setPurchased] = useState(false);

  const selectedPkg =
    CREDIT_PACKAGES.find((p) => p.id === selectedId) ?? CREDIT_PACKAGES[1];
  const activeGb = useCustom ? customGb : selectedPkg.gb;
  const activeTotal = useCustom
    ? Number((customGb * 1.15).toFixed(2))
    : selectedPkg.priceUsd;

  return (
    <AppShell
      title="Buy Internet Credits"
      subtitle="Purchase GB digital service credits to store in your NetShare wallet"
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2">
            {CREDIT_PACKAGES.map((pkg) => {
              const active = !useCustom && selectedId === pkg.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => {
                    setUseCustom(false);
                    setSelectedId(pkg.id);
                    setPurchased(false);
                  }}
                  className={cn(
                    "rounded-2xl border bg-white p-5 text-left transition-all cursor-pointer",
                    active
                      ? "border-[#2563EB] ring-2 ring-[#2563EB]/20 shadow-sm"
                      : "border-slate-200 hover:border-slate-300"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-[#0F172A]">
                      {pkg.name}
                    </span>
                    <Badge variant={active ? "default" : "neutral"}>
                      {pkg.badge}
                    </Badge>
                  </div>
                  <p className="mt-3 font-heading text-3xl font-extrabold text-[#0F172A] tabular-nums">
                    {pkg.gb} GB
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#2563EB]">
                    {formatCurrency(pkg.priceUsd)}{" "}
                    <span className="font-normal text-slate-500">
                      ({formatCurrency(pkg.pricePerGb)}/GB)
                    </span>
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    {pkg.description}
                  </p>
                </button>
              );
            })}
          </div>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Custom GB Amount</CardTitle>
                <p className="text-xs text-slate-500">
                  Slide to choose any custom amount between 5 GB and 250 GB
                </p>
              </div>
              <Button
                variant={useCustom ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setUseCustom(true);
                  setPurchased(false);
                }}
              >
                <Sparkles className="h-4 w-4" />
                Use Custom
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-heading text-2xl font-bold text-[#0F172A] tabular-nums">
                  {customGb} GB
                </span>
                <span className="text-sm font-semibold text-[#2563EB] tabular-nums">
                  {formatCurrency(customGb * 1.15)} ($1.15/GB)
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={250}
                step={5}
                value={customGb}
                onChange={(e) => {
                  setCustomGb(Number(e.target.value));
                  setUseCustom(true);
                  setPurchased(false);
                }}
                className="w-full accent-[#2563EB]"
              />
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <Card className="h-fit p-6">
          <h2 className="font-heading text-lg font-bold text-[#0F172A]">
            Order Summary
          </h2>
          <div className="mt-4 space-y-3 border-b border-slate-100 pb-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Credit Package</span>
              <span className="font-semibold">
                {useCustom ? "Custom Top-up" : selectedPkg.name}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Credits Added</span>
              <span className="font-heading font-bold text-[#2563EB] tabular-nums">
                +{activeGb} GB
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Platform Fee</span>
              <span className="font-semibold text-emerald-600">$0.00</span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="font-semibold text-[#0F172A]">Total Due</span>
            <span className="font-heading text-2xl font-extrabold text-[#0F172A] tabular-nums">
              {formatCurrency(activeTotal)}
            </span>
          </div>

          <div className="mt-5 space-y-2.5">
            <div className="flex items-center gap-3 rounded-xl border border-[#2563EB] bg-blue-50/50 p-3 text-sm">
              <CreditCard className="h-4 w-4 text-[#2563EB]" />
              <span className="font-medium">Visa ending in 4242</span>
            </div>
          </div>

          <Button
            className="mt-5 w-full"
            size="lg"
            onClick={() => setPurchased(true)}
          >
            {purchased ? (
              <>
                <Check className="h-4 w-4" />
                Credits Added to Wallet!
              </>
            ) : (
              `Confirm & Pay ${formatCurrency(activeTotal)}`
            )}
          </Button>

          <p className="mt-4 flex items-start gap-2 text-[11px] text-slate-500">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
            GB credits are digital service credits redeemed across authorized
            NetShare ISP and Wi-Fi partner gateways.
          </p>
        </Card>
      </div>
    </AppShell>
  );
}
