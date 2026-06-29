"use client";

import { type ChangeEvent, useRef } from "react";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";

export default function VerifyCodePage() {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const handleInput = (index: number, event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.replace(/\D/g, "");
    event.target.value = value.slice(0, 1);
    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05050a] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_20%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.12),transparent_20%)]" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-14">
        <div className="mb-10 text-center">
          <div className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">Verify code</div>
          <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">Confirm your access key</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/70">
            Enter the six-digit code from your inbox to unlock the Nexora simulation.
          </p>
        </div>

        <GlassCard className="mx-auto w-full max-w-xl p-10">
          <div className="space-y-8">
            <div className="grid grid-cols-6 gap-3">
              {[...Array(6)].map((_, index) => (
                <input
                  key={index}
                  ref={(element) => {
                    inputsRef.current[index] = element;
                  }}
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={1}
                  onChange={(event) => handleInput(index, event)}
                  className="h-16 rounded-3xl border border-white/10 bg-slate-950/70 text-center text-2xl font-semibold text-white outline-none transition focus:border-cyan-300/50 focus:ring-4 focus:ring-cyan-300/10"
                />
              ))}
            </div>

            <button type="button" className="btn-primary w-full px-5 py-3">
              Verify code
            </button>

            <div className="flex items-center justify-between text-sm text-white/60">
              <span>Don’t see it?</span>
              <button type="button" className="text-cyan-200/80 hover:text-cyan-100">
                Resend code
              </button>
            </div>
          </div>
        </GlassCard>

        <div className="mx-auto mt-8 w-full max-w-xl text-center text-sm text-white/60">
          <Link href="/login" className="ghost-link">
            Return to login
          </Link>
        </div>
      </div>
    </main>
  );
}
