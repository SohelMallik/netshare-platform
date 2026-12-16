"use client";

import { useState } from "react";
import { ArrowDownLeft, Check, Copy, QrCode, Send } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CURRENT_USER } from "@/lib/mock-data";
import { cn, formatGB } from "@/lib/utils";

export default function SendReceivePage() {
  const [tab, setTab] = useState<"send" | "receive">("send");
  const [recipient, setRecipient] = useState("@maya.chen");
  const [amount, setAmount] = useState("10");
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  return (
    <AppShell
      title="Send & Receive GB Credits"
      subtitle="Peer-to-peer Internet credit transfers with zero transfer fees"
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setTab("send")}
            className={cn(
              "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition cursor-pointer",
              tab === "send"
                ? "bg-[#2563EB] text-white"
                : "text-slate-600 hover:text-[#0F172A]"
            )}
          >
            <Send className="h-4 w-4" />
            Send Credits
          </button>
          <button
            type="button"
            onClick={() => setTab("receive")}
            className={cn(
              "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition cursor-pointer",
              tab === "receive"
                ? "bg-[#2563EB] text-white"
                : "text-slate-600 hover:text-[#0F172A]"
            )}
          >
            <ArrowDownLeft className="h-4 w-4" />
            Receive Credits
          </button>
        </div>

        {tab === "send" ? (
          <Card>
            <CardHeader>
              <CardTitle>Send GB Credits</CardTitle>
              <p className="text-xs text-slate-500">
                Available Balance: {formatGB(CURRENT_USER.balanceGb)}
              </p>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">
                    Recipient @handle, Email, or Wallet ID
                  </label>
                  <Input
                    value={recipient}
                    onChange={(e) => {
                      setRecipient(e.target.value);
                      setSent(false);
                    }}
                    placeholder="@username or email"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">
                    Amount (GB)
                  </label>
                  <Input
                    type="number"
                    min="0.5"
                    step="0.5"
                    value={amount}
                    onChange={(e) => {
                      setAmount(e.target.value);
                      setSent(false);
                    }}
                    required
                  />
                  <div className="flex gap-2 pt-1">
                    {["5", "10", "25", "50"].map((preset) => (
                      <Button
                        key={preset}
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setAmount(preset);
                          setSent(false);
                        }}
                      >
                        {preset} GB
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">
                    Note (Optional)
                  </label>
                  <Input placeholder="For remote sprint Wi-Fi access" />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  {sent ? (
                    <>
                      <Check className="h-4 w-4" />
                      Sent {amount} GB to {recipient}
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send {amount || "0"} GB Instantly
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        ) : (
          <Card className="p-6 text-center">
            <div className="mx-auto max-w-sm space-y-4">
              <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50">
                <QrCode className="h-24 w-24 text-[#0F172A]" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                  {CURRENT_USER.handle}
                </h3>
                <p className="text-xs text-slate-500">
                  Wallet ID: {CURRENT_USER.walletId}
                </p>
              </div>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  navigator.clipboard?.writeText(CURRENT_USER.handle);
                  setCopied(true);
                }}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    Handle Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy NetShare Handle
                  </>
                )}
              </Button>
            </div>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
