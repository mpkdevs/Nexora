"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { GlassCard } from "@/components/ui/glass-card";
import { SiteHeader } from "@/components/ui/site-header";

export default function SignupPage() {
  const router = useRouter();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/testpage");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#02030a] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_20%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.14),transparent_20%)]" />
      <div className="pointer-events-none absolute left-10 top-24 h-28 w-28 rounded-full bg-purple-500/10 blur-3xl" />
      <div className="pointer-events-none absolute right-10 bottom-24 h-28 w-28 rounded-full bg-cyan-400/12 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-10">
        <SiteHeader />
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/5 px-4 py-2 text-xs uppercase tracking-[0.32em] text-cyan-200/80">
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
              Neon academy access
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">Create your Nexora identity</h1>
              <p className="mt-3 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
                Register now to unlock AI coaching, XP missions, and the cyberpunk dev playground.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <GlassCard className="space-y-8 p-8 sm:p-10">
            <div className="space-y-4">
              <div className="text-xs uppercase tracking-[0.28em] text-purple-200/70">Why Nexora</div>
              <p className="text-sm leading-relaxed text-white/70">
                A polished cyberpunk academy built to help developers train faster with structure, clarity, and futuristic flair.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/75 p-5">
                <div className="text-sm font-semibold text-cyan-200">AI Guided Flow</div>
                <p className="mt-2 text-sm text-white/70">Go from concept to code with intelligent, mission-based prompts.</p>
              </div>
              <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/75 p-5">
                <div className="text-sm font-semibold text-purple-200">XP Progression</div>
                <p className="mt-2 text-sm text-white/70">Earn rewards for learning milestones and keep momentum in the system.</p>
              </div>
              <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/75 p-5">
                <div className="text-sm font-semibold text-blue-200">Clean dashboard</div>
                <p className="mt-2 text-sm text-white/70">Minimal, premium UI with subtle neon polish and readable structure.</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-8 sm:p-10">
            <div className="space-y-8">
              <div className="space-y-3">
                <div className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">Sign up</div>
                <h2 className="text-3xl font-black text-white">Join the training</h2>
                <p className="text-sm leading-relaxed text-white/70">
                  Build your underground profile and start your next mission with a sleek onboarding flow.
                </p>
              </div>

              <form className="space-y-4" onSubmit={handleSubmit}>
                <label className="flex flex-col gap-2 text-sm text-white/75">
                  <span className="text-xs uppercase tracking-[0.26em] text-white/60">Name</span>
                  <input className="form-input" placeholder="Nova Cipher" type="text" required />
                </label>

                <label className="flex flex-col gap-2 text-sm text-white/75">
                  <span className="text-xs uppercase tracking-[0.26em] text-white/60">Email</span>
                  <input className="form-input" placeholder="you@domain.com" type="email" required />
                </label>

                <label className="flex flex-col gap-2 text-sm text-white/75">
                  <span className="text-xs uppercase tracking-[0.26em] text-white/60">Password</span>
                  <input className="form-input" placeholder="••••••••" type="password" required />
                </label>

                <label className="flex flex-col gap-2 text-sm text-white/75">
                  <span className="text-xs uppercase tracking-[0.26em] text-white/60">Confirm password</span>
                  <input className="form-input" placeholder="••••••••" type="password" required />
                </label>

                <label className="flex items-start gap-3 text-sm text-white/70">
                  <input type="checkbox" className="mt-1 h-4 w-4 rounded border-white/20 bg-slate-900 text-cyan-400 focus:ring-cyan-300" />
                  <span>
                    I agree to the{' '}
                    <a href="/terms" className="text-cyan-200 hover:text-cyan-100">
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="/privacy" className="text-cyan-200 hover:text-cyan-100">
                      Privacy Policy
                    </a>.
                  </span>
                </label>

                <button type="submit" className="btn-primary w-full py-3">
                  Create account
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
                Already have an account?{' '}
                <Link href="/login" className="text-cyan-200 hover:text-cyan-100">
                  Log in
                </Link>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}

