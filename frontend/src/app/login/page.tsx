"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, Mail, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-[#0F172A] p-10 text-white lg:flex">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4]">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <span className="font-heading text-xl font-bold">NetShare</span>
        </Link>

        <div className="max-w-md space-y-4">
          <h1 className="font-heading text-4xl font-bold leading-tight">
            Access your GB Credit Wallet anywhere.
          </h1>
          <p className="text-slate-300">
            Manage your digital service credits, transfer GB to friends, and
            connect to authorized ISP &amp; Wi-Fi partner gateways.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="h-4 w-4 text-[#06B6D4]" />
          <span>Protected by JWT session rotation &amp; gateway authorization</span>
        </div>
      </div>

      <div className="flex items-center justify-center bg-[#F8FAFC] p-6 sm:p-10">
        <div className="w-full max-w-md space-y-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#0F172A]">
              Welcome back
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Sign in to your NetShare account
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              router.push("/dashboard");
            }}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <Input
                  type="email"
                  defaultValue="alex.rivera@netshare.io"
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700">
                  Password
                </label>
                <a href="#" className="text-xs font-medium text-[#2563EB]">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <Input
                  type="password"
                  defaultValue="••••••••••••"
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <Button type="submit" className="w-full" size="lg">
              Sign In to Dashboard
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <p className="text-center text-sm text-slate-600">
            New to NetShare?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#2563EB] hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
