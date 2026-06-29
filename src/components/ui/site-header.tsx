import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-white/10 bg-white/5 px-6 py-4 shadow-[0_20px_80px_rgba(0,0,0,0.22)] backdrop-blur-2xl sm:px-8">
      <div className="flex flex-wrap items-center gap-4">
        <Link href="/" className="group inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-cyan-400/5 px-4 py-3 transition hover:border-cyan-300/40 hover:bg-cyan-400/10">
          <span className="text-2xl font-black tracking-[0.2em] text-white group-hover:text-cyan-100">NEXORA</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.28em] text-white/60">
            βeta
          </span>
        </Link>
        <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/70">
          <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.7)]" />
          2099 Training Nexus
        </div>
      </div>

      <nav className="flex flex-wrap items-center gap-3 text-sm">
        <Link href="/about" className="btn-secondary px-5 py-2 text-sm">
          About
        </Link>
        <Link href="/signup" className="btn-primary px-5 py-2 text-sm">
          Sign up
        </Link>
        <Link href="/login" className="btn-secondary px-5 py-2 text-sm">
          Log in
        </Link>
      </nav>
    </header>
  );
}
