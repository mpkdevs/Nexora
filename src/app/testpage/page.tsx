import Link from "next/link";

export default function TestPage() {
  return (
    <main className="min-h-screen bg-[#02030a] text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-16">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 text-center shadow-[0_0_80px_rgba(0,0,0,0.2)] backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-200/70">Test Page</p>
          <h1 className="mt-4 text-5xl font-black tracking-tight text-white">Hey</h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">
            You’ve reached the Nexora test page after signing in or registering.
          </p>
          <Link href="/" className="btn-secondary mt-8 inline-flex px-6 py-3 text-sm">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
