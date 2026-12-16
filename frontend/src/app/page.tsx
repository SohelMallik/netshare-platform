import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  CreditCard,
  Globe,
  Lock,
  Send,
  ShieldCheck,
  Wallet,
  Wifi,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CREDIT_PACKAGES } from "@/lib/mock-data";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white shadow-sm">
              <Zap className="h-5 w-5" />
            </div>
            <span className="font-heading text-xl font-bold tracking-tight">
              NetShare
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#how-it-works" className="hover:text-[#2563EB]">
              How it Works
            </a>
            <a href="#pricing" className="hover:text-[#2563EB]">
              Credit Packs
            </a>
            <Link href="/networks" className="hover:text-[#2563EB]">
              Network Finder
            </Link>
            <Link href="/provider" className="hover:text-[#2563EB]">
              For ISPs
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Log in
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0F172A] py-16 text-white sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(6,182,212,0.22),_transparent_45%),radial-gradient(circle_at_bottom_left,_rgba(37,99,235,0.28),_transparent_50%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-6">
            <Badge className="border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
              Internet Storage &amp; Sharing Network (ISSN)
            </Badge>
            <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Your Internet.{" "}
              <span className="bg-gradient-to-r from-[#2563EB] via-sky-400 to-[#06B6D4] bg-clip-text text-transparent">
                Your Credits.
              </span>{" "}
              Your Freedom.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Buy Internet Credits measured in GB, store them securely in your
              digital wallet, share GB with anyone in seconds, and connect across
              authorized ISP and Wi-Fi partner gateways.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/dashboard">
                <Button size="lg" className="shadow-lg shadow-blue-600/25">
                  Open Live Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/networks">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-slate-700 bg-slate-900/60 text-white hover:bg-slate-800"
                >
                  <Compass className="h-4 w-4 text-[#06B6D4]" />
                  Explore Networks
                </Button>
              </Link>
            </div>
            <p className="flex items-start gap-2 text-xs text-slate-400">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
              <span>
                Note: GB credits are digital service credits, not physically
                stored data. Real Internet access is provisioned via authorized
                ISP, Wi-Fi partner, and gateway networks.
              </span>
            </p>
          </div>

          {/* Interactive Fintech Wallet Preview Card */}
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-700/70 bg-gradient-to-br from-slate-900 via-[#0F172A] to-slate-900 p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    NetShare Digital Wallet
                  </p>
                  <p className="mt-1 font-heading text-3xl font-bold text-white tabular-nums">
                    142.85 GB
                  </p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB]/20 text-[#06B6D4]">
                  <Wallet className="h-6 w-6" />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <Link
                  href="/buy-credits"
                  className="rounded-2xl border border-slate-800 bg-slate-800/60 p-3 text-center transition hover:border-[#2563EB]"
                >
                  <CreditCard className="mx-auto h-5 w-5 text-[#2563EB]" />
                  <span className="mt-1.5 block text-xs font-medium text-slate-200">
                    Buy GB
                  </span>
                </Link>
                <Link
                  href="/send-receive"
                  className="rounded-2xl border border-slate-800 bg-slate-800/60 p-3 text-center transition hover:border-[#06B6D4]"
                >
                  <Send className="mx-auto h-5 w-5 text-[#06B6D4]" />
                  <span className="mt-1.5 block text-xs font-medium text-slate-200">
                    Send GB
                  </span>
                </Link>
                <Link
                  href="/connect"
                  className="rounded-2xl border border-slate-800 bg-slate-800/60 p-3 text-center transition hover:border-emerald-500"
                >
                  <Wifi className="mx-auto h-5 w-5 text-emerald-400" />
                  <span className="mt-1.5 block text-xs font-medium text-slate-200">
                    Connect
                  </span>
                </Link>
              </div>

              <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Active Gateway</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    MetroFiber 850 Mbps
                  </span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold text-[#0F172A]">
            One Credit Wallet. Every Supported Network.
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-slate-600">
            Decouple your data budget from single-carrier lock-in with transparent
            GB digital service credits.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: CreditCard,
              title: "1. Buy & Store GB Credits",
              desc: "Purchase flexible GB bundles at wholesale-style rates. Unused credits stay in your wallet without arbitrary monthly expiry.",
            },
            {
              icon: Send,
              title: "2. Send & Receive Instantly",
              desc: "Transfer GB credits peer-to-peer to teammates, family, or travelers using @handles or QR codes.",
            },
            {
              icon: Globe,
              title: "3. Connect via Partner Gateways",
              desc: "Authenticate seamlessly at supported ISPs, fiber hotspots, and 5G gateways while tracking live usage.",
            },
          ].map((item) => (
            <Card key={item.title} className="p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.desc}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing Preview */}
      <section id="pricing" className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-heading text-3xl font-bold text-[#0F172A]">
                Transparent GB Credit Packs
              </h2>
              <p className="mt-1 text-slate-600">
                Pay once, store in your wallet, and redeem across any partner node.
              </p>
            </div>
            <Link href="/buy-credits">
              <Button variant="outline">View Full Calculator</Button>
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CREDIT_PACKAGES.map((pkg) => (
              <Card
                key={pkg.id}
                className={`flex flex-col justify-between p-6 ${
                  pkg.highlighted
                    ? "border-[#2563EB] ring-2 ring-[#2563EB]/15"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-[#0F172A]">
                      {pkg.name}
                    </span>
                    <Badge variant={pkg.highlighted ? "default" : "neutral"}>
                      {pkg.badge}
                    </Badge>
                  </div>
                  <p className="mt-4 font-heading text-3xl font-extrabold tabular-nums">
                    {pkg.gb} GB
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    ${pkg.priceUsd.toFixed(2)} (${pkg.pricePerGb.toFixed(2)}/GB)
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    {pkg.description}
                  </p>
                </div>
                <Link href="/buy-credits" className="mt-6 block">
                  <Button
                    className="w-full"
                    variant={pkg.highlighted ? "default" : "outline"}
                  >
                    Select Pack
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F172A] py-10 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <div className="flex items-center gap-2 text-white">
              <Zap className="h-5 w-5 text-[#06B6D4]" />
              <span className="font-heading font-bold">NetShare (ISSN)</span>
            </div>
            <p className="mt-1 text-xs">
              Your Internet. Your Credits. Your Freedom.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs">
            <Link href="/dashboard" className="hover:text-white">
              User Dashboard
            </Link>
            <Link href="/provider" className="hover:text-white">
              Provider Portal
            </Link>
            <Link href="/admin" className="hover:text-white">
              Admin Console
            </Link>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <Lock className="h-3.5 w-3.5" /> Authorized Gateway Metering
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <CheckCircle2 className="h-3.5 w-3.5" /> Part 1 UI/UX Build
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
