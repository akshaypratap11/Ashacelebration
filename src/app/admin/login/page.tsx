"use client";

import React, { useState, useTransition } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Card } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { Badge } from "@/ui/Badge";
import { RoyalFlourish } from "@/ui/Ornament";
import { Lock, Mail, Loader2, AlertCircle } from "lucide-react";
import { SITE_CONTENT } from "@/data/site-content";

export default function AdminLoginPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [email, setEmail] = useState("admin@ashacelebration.com");
  const [password, setPassword] = useState("AshaAdmin@2026!");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    startTransition(async () => {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        setError("Invalid administrative credentials. Please verify your email and password.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#171513] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Badge variant="gold" className="bg-gold-500/20 text-gold-300 border-gold-400/40 mb-3">
            Internal Staff Portal
          </Badge>
          {/* Text-only Wordmark (Requirement 5) */}
          <h1 className="font-heading text-3xl font-bold tracking-widest text-[#FAF7EE]">
            {SITE_CONTENT.business.wordmark.toUpperCase()}
          </h1>
          <RoyalFlourish className="my-2 opacity-80 text-gold-400" />
          <p className="text-xs text-ivory-200/70 uppercase tracking-wider">
            Management & Availability Control
          </p>
        </div>

        <Card className="bg-[#24201E] border-gold-500/30 text-ivory-100 p-8 shadow-2xl">
          {error && (
            <div className="mb-6 p-3 rounded-sm bg-crimson-950/60 border border-crimson-500/50 text-crimson-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-crimson-400" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300 mb-1.5">
                Staff Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gold-500/60 absolute left-3 top-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@ashacelebration.com"
                  className="w-full h-11 pl-10 pr-3 text-sm rounded-sm bg-[#181615] border border-gold-500/30 text-ivory-100 focus:outline-none focus:border-gold-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gold-500/60 absolute left-3 top-3.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full h-11 pl-10 pr-3 text-sm rounded-sm bg-[#181615] border border-gold-500/30 text-ivory-100 focus:outline-none focus:border-gold-400"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isPending}
              variant="gold"
              size="lg"
              className="w-full text-ink-950 font-bold tracking-wide mt-2"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <span>Sign In to Dashboard</span>
              )}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-gold-500/20 text-center text-[11px] text-ivory-200/50">
            Admin Account: <span className="text-gold-300 font-mono">admin@ashacelebration.com</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
