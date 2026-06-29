"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { GlassCard } from "@/components/ui/glass-card";
import { SiteHeader } from "@/components/ui/site-header";

export default function LoginPage() {
  const router = useRouter();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/testpage");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#02030a] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.14),transparent_20%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.16),transparent_25%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_55%)]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-10">
        <SiteHeader />
        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/5 px-4 py-2 text-xs uppercase tracking-[0.32em] text-cyan-200/80">
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
              Secure mission access
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                Sign in to your Nexora command console
              </h1>
              <p className="max-w-xl text-sm leading-7 text-white/70 sm:text-base">
                Access the AI academy, track your XP, and launch your coding simulations from a polished cyberpunk interface.
              </p>
            </div>

            <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_0_80px_rgba(0,0,0,0.18)] backdrop-blur-xl">
              <div className="space-y-3">
                <div className="text-xs uppercase tracking-[0.28em] text-purple-200/70">Platform highlights</div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-slate-900/75 p-4">
                    <div className="text-sm font-semibold text-white">AI Tutor</div>
                    <p className="mt-2 text-sm text-white/60">Get context-aware code guidance and mission feedback.</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-slate-900/75 p-4">
                    <div className="text-sm font-semibold text-white">XP progression</div>
                    <p className="mt-2 text-sm text-white/60">Track your mastery with quest-based progress and levels.</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-4">
                  <span className="text-xs uppercase tracking-[0.28em] text-cyan-200/75">Status</span>
                  <p className="mt-2 text-sm text-white/70">Stable, encrypted, ready for launch.</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-4">
                  <span className="text-xs uppercase tracking-[0.28em] text-purple-200/75">Network</span>
                  <p className="mt-2 text-sm text-white/70">Synced with the underground academy grid.</p>
                </div>
              </div>
            </div>
          </div>

          <GlassCard className="p-8 sm:p-10">
            <div className="space-y-8">
              <div className="space-y-3">
                <div className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">Welcome back</div>
                <h2 className="text-3xl font-black text-white">Unlock your training hub</h2>
                <p className="text-sm leading-relaxed text-white/70">
                  Use your secure credentials to continue your journey through smart coding missions.
                </p>
              </div>

              <form className="space-y-5" onSubmit={handleSubmit}>
                <label className="block text-sm text-white/75">
                  <span className="mb-2 block text-xs uppercase tracking-[0.26em] text-white/60">Email</span>
                  <input
                    className="form-input"
                    placeholder="you@domain.com"
                    type="email"
                    required
                  />
                </label>

                <label className="block text-sm text-white/75">
                  <span className="mb-2 block text-xs uppercase tracking-[0.26em] text-white/60">Password</span>
                  <input
                    className="form-input"
                    placeholder="••••••••"
                    type="password"
                    required
                  />
                </label>

                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                  <label className="inline-flex items-center gap-2 text-sm text-white/65">
                    <input type="checkbox" className="h-4 w-4 rounded border-white/20 bg-slate-900 text-cyan-400 focus:ring-cyan-300" />
                    Remember me
                  </label>
                  <Link href="/forgot-password" className="ghost-link text-sm">
                    Forgot password?
                  </Link>
                </div>

                <button type="submit" className="btn-primary w-full py-3">
                  Continue
                </button>
              </form>

              <div className="border-t border-white/10 pt-5 text-center text-sm text-white/60">
                  <p className="mb-4 uppercase tracking-[0.3em] text-xs text-white/50">Continue with</p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <button type="button" className="oauth-btn">
                      <span>GitHub</span>
                    </button>
                    <button type="button" className="oauth-btn">
                      <span>Google</span>
                    </button>
                    <button type="button" className="oauth-btn">
                      <span>Discord</span>
                    </button>
                  </div>
              </div>

              <div className="text-center text-sm text-white/60">
                New to Nexora?{' '}
                <Link href="/signup" className="text-cyan-200 hover:text-cyan-100">
                  Create an account
                </Link>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
