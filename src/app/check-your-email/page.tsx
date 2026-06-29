import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";

export default function CheckEmailPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05050a] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.13),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.13),transparent_25%)]" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-14">
        <div className="mb-12 flex flex-col gap-4 text-center">
          <div className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">Verification sent</div>
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">Check your inbox</h1>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-white/70">
            We sent a verification link to your email. Click the link to continue into the Nexora system.
          </p>
        </div>

        <GlassCard className="mx-auto w-full max-w-xl p-10 text-center">
          <div className="space-y-8">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-cyan-400/10 text-cyan-200 shadow-[0_0_40px_rgba(34,211,238,0.15)]">
              <span className="text-3xl">✉️</span>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-white/70">
                The secure link is on its way. If it doesn’t arrive in a few minutes, check your spam folder or resend the request.
              </p>
              <div className="mx-auto flex max-w-sm items-center justify-center gap-3 rounded-3xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-white/70">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-purple-300 shadow-[0_0_18px_rgba(168,85,247,0.55)]" />
                Email dispatch queued
              </div>
            </div>

            <Link href="/login" className="btn-primary mx-auto w-full max-w-xs px-5 py-3">
              Back to login
            </Link>
          </div>
        </GlassCard>
      </div>
    </main>
  );
}
