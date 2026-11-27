"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Crown, KeyRound, Mail, ArrowRight, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get("next") || "/admin";
  const urlError = searchParams.get("error");

  const [mode, setMode] = useState<"password" | "magic" | "forgot">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(
    urlError === "unauthorized" ? "Your account is not registered as an active staff member." : ""
  );
  const [successMsg, setSuccessMsg] = useState("");

  const supabase = createClient();

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMsg(error.message);
        setLoading(false);
        return;
      }

      if (data.user) {
        // Check profile
        const { data: profile, error: pErr } = await supabase
          .from("profiles")
          .select("role, active")
          .eq("id", data.user.id)
          .single();

        if (pErr || !profile || !profile.active) {
          await supabase.auth.signOut();
          setErrorMsg("Your account exists in Auth but has no active Staff profile. Contact the owner.");
          setLoading(false);
          return;
        }

        router.push(nextUrl);
        router.refresh();
      }
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred.");
      setLoading(false);
    }
  };

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const origin = window.location.origin;
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: {
          emailRedirectTo: `${origin}/admin`,
        },
      });

      if (error) {
        setErrorMsg(error.message);
      } else {
        setSuccessMsg(`Magic login link sent to ${email}. Check your inbox!`);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to send magic link.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const origin = window.location.origin;
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${origin}/admin/login?mode=reset`,
      });

      if (error) {
        setErrorMsg(error.message);
      } else {
        setSuccessMsg(`Password reset instructions sent to ${email}.`);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to send reset link.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-5 sm:p-8 bg-[#FAF5EC] text-ink">
      <div className="w-full max-w-md rounded-[28px] border border-black/10 bg-white p-7 sm:p-9">
        {/* Brand Header */}
        <div className="text-center space-y-2 mb-8">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#3e0c16] text-[#b8893b]">
            <Crown className="h-6 w-6" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b8893b] block">
            Staff Portal
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
            Asha Celebration
          </h1>
          <p className="text-xs text-ink/70">
            Sign in with your authorized staff credentials to manage bookings.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#FAF5EC] p-1 mb-6 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setMode("password");
              setErrorMsg("");
              setSuccessMsg("");
            }}
            className={`rounded-lg py-2 transition ${
              mode === "password"
                ? "bg-white text-ink shadow-none border border-black/10"
                : "text-ink/60 hover:text-ink"
            }`}
          >
            Password
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("magic");
              setErrorMsg("");
              setSuccessMsg("");
            }}
            className={`rounded-lg py-2 transition ${
              mode === "magic"
                ? "bg-white text-ink shadow-none border border-black/10"
                : "text-ink/60 hover:text-ink"
            }`}
          >
            Magic Link
          </button>
        </div>

        {/* Alerts */}
        {errorMsg && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800 flex items-start gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-800 flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* PASSWORD FORM */}
        {mode === "password" && (
          <form onSubmit={handlePasswordLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
                Staff Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="staff@ashacelebration.com"
                  className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 pl-10 text-xs sm:text-sm outline-none transition focus:border-[#3e0c16]"
                />
                <Mail className="absolute left-3.5 top-3 h-4 w-4 text-ink/40" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setMode("forgot");
                    setErrorMsg("");
                    setSuccessMsg("");
                  }}
                  className="text-xs text-[#b8893b] hover:underline"
                >
                  Forgot?
                </button>
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 pl-10 text-xs sm:text-sm outline-none transition focus:border-[#3e0c16]"
                />
                <KeyRound className="absolute left-3.5 top-3 h-4 w-4 text-ink/40" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 rounded-full bg-[#3e0c16] py-3 text-xs font-semibold text-white transition hover:bg-[#5B1220] flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        )}

        {/* MAGIC LINK FORM */}
        {mode === "magic" && (
          <form onSubmit={handleMagicLink} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
                Staff Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="staff@ashacelebration.com"
                  className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 pl-10 text-xs sm:text-sm outline-none transition focus:border-[#3e0c16]"
                />
                <Mail className="absolute left-3.5 top-3 h-4 w-4 text-ink/40" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 rounded-full bg-[#3e0c16] py-3 text-xs font-semibold text-white transition hover:bg-[#5B1220] flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending Link...</span>
                </>
              ) : (
                <>
                  <span>Send Magic Link</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        )}

        {/* FORGOT PASSWORD FORM */}
        {mode === "forgot" && (
          <form onSubmit={handleForgotPassword} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
                Enter your staff email to reset password
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="staff@ashacelebration.com"
                  className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 pl-10 text-xs sm:text-sm outline-none transition focus:border-[#3e0c16]"
                />
                <Mail className="absolute left-3.5 top-3 h-4 w-4 text-ink/40" />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMode("password")}
                className="flex-1 rounded-full border border-black/15 py-3 text-xs font-semibold text-ink hover:bg-black/5"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 rounded-full bg-[#3e0c16] py-3 text-xs font-semibold text-white transition hover:bg-[#5B1220] flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <span>Reset Password</span>}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FAF5EC]">
          <Loader2 className="h-6 w-6 animate-spin text-[#3e0c16]" />
        </div>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}
