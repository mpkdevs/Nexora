interface FeatureCardProps {
  label: string;
  title: string;
  description: string;
  accent: string;
}

export function FeatureCard({ label, title, description, accent }: FeatureCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40">
      <div
        className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(650px circle at 20% 10%, ${accent}, transparent 42%)` }}
      />
      <div className="relative z-10">
        <div className="text-sm font-semibold uppercase tracking-[0.26em] text-cyan-200/80">{label}</div>
        <h3 className="mt-4 text-2xl font-semibold text-white">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-white/70">{description}</p>
      </div>
    </div>
  );
}
