"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Building2, User, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<"user" | "provider">("user");

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] p-6">
      <div className="w-full max-w-lg space-y-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] text-white">
              <Zap className="h-4 w-4" />
            </div>
            <span className="font-heading text-lg font-bold text-[#0F172A]">
              NetShare
            </span>
          </Link>
          <span className="text-xs font-medium text-slate-500">
            Step 1 of 1
          </span>
        </div>

        <div>
          <h1 className="font-heading text-2xl font-bold text-[#0F172A]">
            Create your NetShare account
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Your Internet. Your Credits. Your Freedom.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRole("user")}
            className={cn(
              "flex items-center gap-2.5 rounded-xl border p-3.5 text-left transition",
              role === "user"
                ? "border-[#2563EB] bg-blue-50/60 text-[#2563EB]"
                : "border-slate-200 text-slate-600 hover:bg-slate-50"
            )}
          >
            <User className="h-5 w-5" />
            <div>
              <p className="text-sm font-semibold">Personal User</p>
              <p className="text-[11px] opacity-80">Buy, share &amp; connect</p>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setRole("provider")}
            className={cn(
              "flex items-center gap-2.5 rounded-xl border p-3.5 text-left transition",
              role === "provider"
                ? "border-[#2563EB] bg-blue-50/60 text-[#2563EB]"
                : "border-slate-200 text-slate-600 hover:bg-slate-50"
            )}
          >
            <Building2 className="h-5 w-5" />
            <div>
              <p className="text-sm font-semibold">ISP / Provider</p>
              <p className="text-[11px] opacity-80">Monetize gateways</p>
            </div>
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            router.push(role === "provider" ? "/provider" : "/dashboard");
          }}
          className="space-y-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Full Name
              </label>
              <Input placeholder="Alex Rivera" required />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                @Handle
              </label>
              <Input placeholder="@alex.rivera" required />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">
              Email Address
            </label>
            <Input type="email" placeholder="alex@example.com" required />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">
              Password
            </label>
            <Input type="password" placeholder="Min. 8 characters" required />
          </div>

          <Button type="submit" className="w-full" size="lg">
            Create {role === "provider" ? "Provider" : "Personal"} Account
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>

        <p className="text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#2563EB] hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
