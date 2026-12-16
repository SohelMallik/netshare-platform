import { LucideIcon } from "lucide-react";
import { Card } from "./card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon: LucideIcon;
  accent?: "blue" | "cyan" | "navy" | "emerald";
}

const ACCENT_MAP = {
  blue: "bg-blue-50 text-[#2563EB]",
  cyan: "bg-cyan-50 text-[#06B6D4]",
  navy: "bg-slate-100 text-[#0F172A]",
  emerald: "bg-emerald-50 text-emerald-600",
};

export function StatCard({
  label,
  value,
  change,
  trend = "neutral",
  icon: Icon,
  accent = "blue",
}: StatCardProps) {
  return (
    <Card className="p-5 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            {label}
          </p>
          <p className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#0F172A] tabular-nums">
            {value}
          </p>
          {change && (
            <p
              className={cn(
                "mt-1.5 text-xs font-medium",
                trend === "up" && "text-emerald-600",
                trend === "down" && "text-red-600",
                trend === "neutral" && "text-slate-500"
              )}
            >
              {change}
            </p>
          )}
        </div>
        <div className={cn("rounded-xl p-2.5", ACCENT_MAP[accent])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  );
}
