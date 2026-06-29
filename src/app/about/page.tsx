import { GlassCard } from "@/components/ui/glass-card";
import { SiteHeader } from "@/components/ui/site-header";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05050a] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(168,85,247,0.12),transparent_25%),radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_20%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-10">
        <SiteHeader />
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">About Nexora</div>
            <h1 className="mt-3 max-w-2xl text-4xl font-black tracking-tight text-white sm:text-5xl">
              A cyberpunk AI learning platform built for coders in 2099.
            </h1>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <GlassCard className="p-10">
            <div className="max-w-2xl space-y-8 text-white/80">
              <section className="space-y-4">
                <div className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Mission</div>
                <p className="text-lg leading-relaxed text-white/80">
                  Nexora empowers developers with adaptive cyberpunk learning paths, real-time AI coaching, and an XP system that turns every challenge into progress.
                </p>
              </section>

              <section className="space-y-4">
                <div className="text-xs uppercase tracking-[0.3em] text-purple-200/70">Vision</div>
                <p className="text-lg leading-relaxed text-white/80">
                  We envision a polished tech academy where creativity meets discipline, and every coder ships faster in a future-ready interface.
                </p>
              </section>

              <section className="space-y-4">
                <div className="text-xs uppercase tracking-[0.3em] text-blue-200/70">Why it exists</div>
                <p className="text-lg leading-relaxed text-white/80">
                  To replace cluttered learning platforms with a sleek, immersive experience built for serious learners who want structure, style, and speed.
                </p>
              </section>
            </div>
          </GlassCard>

          <div className="grid gap-6">
            <GlassCard className="p-8">
              <div className="space-y-5">
                <div className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">Brand story</div>
                <p className="text-sm leading-relaxed text-white/70">
                  In the year 2099, the underground academy merges holographic mentors and algorithmic quests to teach developers the craft behind code systems.
                </p>
              </div>
            </GlassCard>

            <GlassCard className="p-8">
              <div className="space-y-5">
                <div className="text-xs uppercase tracking-[0.28em] text-purple-200/70">Startup grade UX</div>
                <p className="text-sm leading-relaxed text-white/70">
                  Clean layouts, soft glow borders, and minimal content help Nexora feel like a product ready for launch day.
                </p>
              </div>
            </GlassCard>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <GlassCard className="p-8">
            <div className="space-y-4">
              <div className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">Core values</div>
              <ul className="space-y-3 text-sm text-white/70">
                <li>• Practical learning with code-first challenges</li>
                <li>• AI coaching with human clarity</li>
                <li>• Progress tracking that feels rewarding</li>
              </ul>
            </div>
          </GlassCard>

          <GlassCard className="p-8">
            <div className="space-y-4">
              <div className="text-xs uppercase tracking-[0.28em] text-purple-200/70">What makes it different</div>
              <p className="text-sm leading-relaxed text-white/70">
                Nexora combines a clear learning system, cyberpunk polish, and modern SaaS restraint—no noisy chrome, just premium utility.
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
