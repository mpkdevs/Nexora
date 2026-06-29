"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { GlassCard } from "@/components/ui/glass-card";

export default function ForgotPasswordPage() {
  const router = useRouter();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/verify-code");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05050a] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.14),transparent_18%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.14),transparent_18%)]" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-12">
        <div className="mx-auto w-full max-w-2xl">
          <div className="mb-10 rounded-[2rem] border border-cyan-300/10 bg-white/5 p-8 shadow-[0_0_60px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">Password recovery</div>
                <h1 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl">
                  Reset your Nexora access
                </h1>
              </div>
              <Link href="/login" className="btn-secondary px-5 py-3 text-sm">
                Back to login
              </Link>
            </div>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/70">
              Enter your registered email and we’ll send a secure code to your inbox. This is the first step to reclaim your session and continue the academy.
            </p>
          </div>

          <GlassCard className="mx-auto w-full max-w-md p-8">
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="text-xs uppercase tracking-[0.28em] text-purple-200/70">Recovery link</div>
                <p className="text-sm leading-7 text-slate-300">
                  This reset action will move you to the verification flow after you submit your email.
                </p>
              </div>

              <form className="space-y-5" onSubmit={handleSubmit}>
                <label className="block text-sm text-white/75">
                  <span className="mb-2 block text-xs uppercase tracking-[0.26em] text-white/60">Email address</span>
                  <input
                    className="form-input"
                    placeholder="you@domain.com"
                    type="email"
                    required
                  />
                </label>

                <button type="submit" className="btn-primary w-full py-3">
                  Send reset link
                </button>
              </form>
            </div>
          </GlassCard>

          <div className="mt-8 rounded-[2rem] border border-white/10 bg-[#11131a]/80 p-6 text-sm text-slate-400 shadow-[0_0_40px_rgba(0,0,0,0.15)]">
            <p className="text-white/80">Tip:</p>
            <p className="mt-2 leading-7">
              For now, this flow routes directly to the verification page when you submit the reset request. The verification step is where your access key will be confirmed.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
