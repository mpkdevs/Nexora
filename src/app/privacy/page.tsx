import { GlassCard } from "@/components/ui/glass-card";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#090b10] text-slate-100">
      <div className="relative overflow-hidden px-6 py-10 sm:px-10 lg:px-20">
        <div className="absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top_right,_rgba(168,85,247,0.14),transparent_40%)] blur-3xl" />
        <div className="relative mx-auto max-w-6xl space-y-6">
          <div className="space-y-3 text-center">
            <p className="text-sm uppercase tracking-[0.36em] text-emerald-300/80">Privacy</p>
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
              Nexora Privacy Policy
            </h1>
            <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              Protecting your learning data is core to Nexora. This policy explains what we collect, how we use it, and how we secure your interaction with the AI academy.
            </p>
          </div>

          <GlassCard className="space-y-6 border border-slate-700/70 bg-[#11131a]/95 p-8 shadow-[0_0_60px_rgba(16,24,40,0.3)]">
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-emerald-300">Data We Collect</h2>
              <p className="text-sm leading-7 text-slate-300">
                We collect information you provide during registration, profile settings, and learning activity. This includes email, display name, progress metrics, and session data used to personalize your experience.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-emerald-300">How We Use Data</h2>
              <p className="text-sm leading-7 text-slate-300">
                Data is used to deliver platform features, tailor AI guidance, map progress across quests, and improve product reliability. Usage data helps us refine onboarding, lesson flow, and system performance.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-emerald-300">Cookies</h2>
              <p className="text-sm leading-7 text-slate-300">
                Nexora uses cookies and local storage for authentication, session persistence, and analytics. Cookies support secure login flows and preserve your dashboard state across visits.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-emerald-300">AI Data Processing Disclaimer</h2>
              <p className="text-sm leading-7 text-slate-300">
                AI processing may analyze anonymized interaction data to power recommendations and training feedback. We do not expose your personal data in raw form through AI outputs, and AI responses are generated based on patterns rather than direct reuse of your private content.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-emerald-300">Third-party Services</h2>
              <p className="text-sm leading-7 text-slate-300">
                Nexora may integrate with third-party services such as OpenAI or analytics providers to support AI features and platform telemetry. Data shared with partners is limited to what is necessary to deliver the service.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-emerald-300">Data Protection</h2>
              <p className="text-sm leading-7 text-slate-300">
                We maintain industry-standard safeguards for data in transit and at rest, including encryption and access controls. Regular reviews help ensure our security posture remains aligned with SaaS best practices.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-emerald-300">User Rights</h2>
              <p className="text-sm leading-7 text-slate-300">
                You can request access to your account data, update your profile information, or close your account. Contact our support team for requests related to data correction or deletion.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-emerald-300">Contact Information</h2>
              <p className="text-sm leading-7 text-slate-300">
                For privacy inquiries, reach out to privacy@nexora.io or use the support channel within the app. We aim to respond promptly and maintain transparency about our data practices.
              </p>
            </section>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
