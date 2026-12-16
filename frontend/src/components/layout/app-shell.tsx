"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  ArrowLeftRight,
  Building2,
  Compass,
  CreditCard,
  History,
  LayoutDashboard,
  Menu,
  PlusCircle,
  Settings,
  ShieldCheck,
  Wallet,
  Wifi,
  X,
  Zap,
} from "lucide-react";
import { cn, formatGB } from "@/lib/utils";
import { CURRENT_USER } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

const USER_NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/wallet", label: "Wallet", icon: Wallet },
  { href: "/buy-credits", label: "Buy Credits", icon: CreditCard },
  { href: "/send-receive", label: "Send & Receive", icon: ArrowLeftRight },
  { href: "/connect", label: "Connect Internet", icon: Wifi },
  { href: "/networks", label: "Network Finder", icon: Compass },
  { href: "/analytics", label: "Usage Analytics", icon: Activity },
  { href: "/transactions", label: "Transactions", icon: History },
  { href: "/settings", label: "Profile & Settings", icon: Settings },
];

const PORTAL_NAV = [
  { href: "/provider", label: "Provider Portal", icon: Building2 },
  { href: "/admin", label: "Admin Console", icon: ShieldCheck },
];

export function AppShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const NavContent = () => (
    <div className="flex h-full flex-col justify-between bg-[#0F172A] px-4 py-6 text-slate-300">
      <div className="space-y-6">
        <Link href="/" className="flex items-center gap-2.5 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white shadow-md">
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <span className="font-heading text-lg font-bold tracking-tight text-white">
              NetShare
            </span>
            <p className="text-[10px] font-medium uppercase tracking-widest text-cyan-400">
              ISSN Platform
            </p>
          </div>
        </Link>

        <nav className="space-y-1">
          <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Personal
          </p>
          {USER_NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#2563EB] text-white shadow-sm"
                    : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <nav className="space-y-1">
          <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Portals
          </p>
          {PORTAL_NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#06B6D4] text-[#0F172A] font-semibold"
                    : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400">Wallet Balance</span>
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </div>
        <p className="mt-1 font-heading text-lg font-bold text-white tabular-nums">
          {formatGB(CURRENT_USER.balanceGb)}
        </p>
        <p className="mt-0.5 truncate text-xs text-slate-400">
          {CURRENT_USER.handle}
        </p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-0 h-screen">
          <NavContent />
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw]">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-5 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              aria-label="Close navigation"
            >
              <X className="h-5 w-5" />
            </button>
            <NavContent />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-heading text-base font-bold text-[#0F172A] sm:text-lg">
                {title}
              </h1>
              {subtitle && (
                <p className="hidden text-xs text-slate-500 sm:block">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/connect" className="hidden sm:inline-flex">
              <Button variant="outline" size="sm">
                <Wifi className="h-4 w-4 text-[#06B6D4]" />
                Connect
              </Button>
            </Link>
            <Link href="/buy-credits">
              <Button size="sm">
                <PlusCircle className="h-4 w-4" />
                Buy GB
              </Button>
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-slate-200 bg-white/95 py-2 backdrop-blur-md lg:hidden">
        {[
          { href: "/dashboard", label: "Home", icon: LayoutDashboard },
          { href: "/wallet", label: "Wallet", icon: Wallet },
          { href: "/connect", label: "Connect", icon: Wifi },
          { href: "/send-receive", label: "Share", icon: ArrowLeftRight },
        ].map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-medium",
                active ? "text-[#2563EB]" : "text-slate-500"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
