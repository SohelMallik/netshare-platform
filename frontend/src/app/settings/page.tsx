"use client";

import { useState } from "react";
import { Bell, Check, Lock, Shield, User } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { CURRENT_USER } from "@/lib/mock-data";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);

  return (
    <AppShell
      title="Profile & Settings"
      subtitle="Manage your NetShare identity, security preferences, and balance alerts"
    >
      <div className="mx-auto max-w-4xl space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
              <User className="h-5 w-5" />
            </div>
            <div>
              <CardTitle>Personal Information</CardTitle>
              <p className="text-xs text-slate-500">
                Your public @handle is used for peer-to-peer GB transfers
              </p>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  Full Name
                </label>
                <Input defaultValue={CURRENT_USER.name} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  NetShare Handle
                </label>
                <Input defaultValue={CURRENT_USER.handle} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Email Address
              </label>
              <Input type="email" defaultValue={CURRENT_USER.email} />
            </div>
            <Button onClick={() => setSaved(true)}>
              {saved ? (
                <>
                  <Check className="h-4 w-4" />
                  Profile Saved
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Shield className="h-5 w-5 text-[#2563EB]" />
                <CardTitle>Security &amp; 2FA</CardTitle>
              </div>
              <Badge variant="success">Enabled</Badge>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-slate-600">
              <p>
                Two-factor authentication protects P2P transfers over 25 GB and
                new gateway authorizations.
              </p>
              <Button variant="outline" size="sm">
                <Lock className="h-4 w-4" />
                Change Password
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center gap-2.5">
              <Bell className="h-5 w-5 text-[#06B6D4]" />
              <CardTitle>Low Balance Alerts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600">
                Notify me when my wallet drops below:
              </p>
              <Input type="number" defaultValue="10" />
              <p className="text-xs text-slate-400">
                Measured in GB digital service credits.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
