"use client";

import Link from "next/link";
import { FeatureCard } from "@/components/ui/feature-card";
import { SiteHeader } from "@/components/ui/site-header";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#02030a] text-white">
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes softGlow { 0%,100% { opacity: .28; } 50% { opacity: .65; } }
        .nx-fade { animation: fadeUp 700ms cubic-bezier(.2,.8,.2,1) both; }
        .nx-softGlow { animation: softGlow 5s ease-in-out infinite; }
      `}</style>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.14),transparent_15%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.16),transparent_20%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_45%)]" />
      <div className="pointer-events-none absolute left-10 top-24 h-28 w-28 rounded-full bg-cyan-400/12 blur-3xl nx-softGlow" style={{ animationDelay: "-1.6s" }} />
      <div className="pointer-events-none absolute right-10 bottom-24 h-28 w-28 rounded-full bg-purple-500/10 blur-3xl nx-softGlow" style={{ animationDelay: "-2.4s" }} />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-14">
        <SiteHeader />

        <section className="nx-fade grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-8">
            <div className="space-y-6 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/50 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/60">
                <span className="h-2 w-2 rounded-full bg-purple-300 shadow-[0_0_10px_rgba(168,85,247,0.7)]" />
                AI-driven academy
              </div>
              <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-6xl">
                A cyberpunk RPG coding academy built for the future.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
                Nexora blends polished SaaS clarity with neon-glow worldbuilding, mission-based progression, and an AI tutor designed to make every developer feel elite.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-6 shadow-[0_0_45px_rgba(0,0,0,0.25)] backdrop-blur-xl">
                <div className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">Focus</div>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Clean pacing, sharp interface, and mission-driven learning without the noise.
                </p>
              </div>
              <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-6 shadow-[0_0_45px_rgba(0,0,0,0.25)] backdrop-blur-xl">
                <div className="text-xs uppercase tracking-[0.28em] text-purple-200/70">Progress</div>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Track XP, unlock ranks, and level up through code challenges tailored for serious builders.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_0_80px_rgba(0,0,0,0.18)] backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3 rounded-3xl border border-white/10 bg-slate-950/75 px-4 py-3 text-sm text-white/70">
              <span className="font-semibold text-white">Live Mission Pulse</span>
              <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-cyan-200/80">
                Active
              </span>
            </div>
            <div className="mt-8 space-y-5">
              <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-5">
                <div className="flex items-center justify-between gap-3 text-sm text-white/70">
                  <span>AI Mentor</span>
                  <span className="text-cyan-200">Online</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  Adaptive feedback for your next training module.
                </p>
              </div>
              <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-5">
                <div className="flex items-center justify-between gap-3 text-sm text-white/70">
                  <span>XP Vault</span>
                  <span className="text-purple-200">+420</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  Earned through code quests, refactors, and deployment drills.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="nx-fade mt-16 pb-16">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">Core platform</div>
              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Everything you need to train, level up, and ship.</h2>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
              Build your coding practice like a premium SaaS startup.
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <FeatureCard
              label="AI Tutor"
              title="Strategy-level code coaching"
              description="Get next-step guidance, refactors, and reasoning—so you build the right mental model."
              accent="rgba(34,211,238,.25)"
            />
            <FeatureCard
              label="RPG XP"
              title="Quests that turn practice into progress"
              description="Earn XP for mastery patterns, ship milestones, and unlock the next training encounter."
              accent="rgba(168,85,247,.25)"
            />
            <FeatureCard
              label="Playground"
              title="A safe arena to run, test, and learn"
              description="Trial-by-fire scenarios with instant feedback—without breaking your workflow."
              accent="rgba(59,130,246,.18)"
            />
          </div>
        </section>

        <footer className="nx-fade pb-10">
          <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-center">
            <div className="text-sm font-medium text-white/75">NEXORA v1 • cyberpunk learning OS</div>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-white/55">
              <span>Glitch-safe UI • CSS-only HUD effects • 2099-ready training</span>
              <span className="text-white/40">•</span>
              <Link href="/terms" className="text-cyan-200 hover:text-cyan-100">
                Terms
              </Link>
              <span className="text-white/40">•</span>
              <Link href="/privacy" className="text-cyan-200 hover:text-cyan-100">
                Privacy
              </Link>
            </div>
          </div>
        </footer>
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-6 top-6 h-2.5 w-2.5 rounded-full bg-cyan-200/80 shadow-[0_0_20px_rgba(34,211,238,0.6)]" />
        <div className="absolute right-6 top-6 h-2.5 w-2.5 rounded-full bg-purple-200/80 shadow-[0_0_20px_rgba(168,85,247,0.6)]" />
        <div className="absolute left-6 bottom-6 h-2.5 w-2.5 rounded-full bg-blue-200/80 shadow-[0_0_20px_rgba(59,130,246,0.6)]" />
      </div>
    </main>
  );
}

