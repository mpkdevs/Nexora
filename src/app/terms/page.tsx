import { GlassCard } from "@/components/ui/glass-card";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#090b10] text-slate-100">
      <div className="relative overflow-hidden px-6 py-10 sm:px-10 lg:px-20">
        <div className="absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top,_rgba(58,255,149,0.16),transparent_45%)] blur-3xl" />
        <div className="relative mx-auto max-w-6xl space-y-6">
          <div className="space-y-3 text-center">
            <p className="text-sm uppercase tracking-[0.36em] text-emerald-300/80">Legal</p>
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
              Nexora Terms of Service
            </h1>
            <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              These terms govern your access to the Nexora platform, the AI-powered learning environment, and the features that support your progression through missions, levels, and community experiences.
            </p>
          </div>

          <GlassCard className="space-y-6 border border-slate-700/70 bg-[#11131a]/95 p-8 shadow-[0_0_60px_rgba(16,24,40,0.3)]">
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-emerald-300">Acceptance of Terms</h2>
              <p className="text-sm leading-7 text-slate-300">
                By using Nexora, you agree to these terms and any updates we publish. The platform is offered as a modern SaaS experience, and your continued access means you accept the policies and restrictions described here.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-emerald-300">User Responsibilities</h2>
              <p className="text-sm leading-7 text-slate-300">
                You are responsible for maintaining the security of your account credentials, keeping your profile information accurate, and using the service in a manner consistent with our intended learning and development use cases.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-emerald-300">AI Usage Disclaimer</h2>
              <p className="text-sm leading-7 text-slate-300">
                Nexora uses AI-generated guidance and recommendations to enhance your learning path. AI outputs are suggestive and should be validated by you. We do not guarantee the accuracy of every recommendation or code sample generated within the platform.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-emerald-300">Account Rules</h2>
              <p className="text-sm leading-7 text-slate-300">
                Each account is for individual use only. Sharing login credentials or abusing invite privileges may result in suspension. You agree to comply with usage limits and not to engage in any activity that compromises the integrity of the service.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-emerald-300">Data Usage</h2>
              <p className="text-sm leading-7 text-slate-300">
                We may process interaction data, progress signals, and profile metadata to improve features, personalize experience, and detect abuse. Data handling is governed by our Privacy Policy and is not sold to third parties.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-emerald-300">Service Availability</h2>
              <p className="text-sm leading-7 text-slate-300">
                Nexora aims for high availability, but downtime may occur for maintenance, updates, or unforeseen issues. We reserve the right to modify or suspend features with reasonable notice when required for security or product improvements.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-emerald-300">Limitation of Liability</h2>
              <p className="text-sm leading-7 text-slate-300">
                To the maximum extent permitted by law, Nexora is not liable for indirect losses, lost productivity, or decisions made based on AI recommendations. Our liability is limited to the extent described in this agreement.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-emerald-300">Termination</h2>
              <p className="text-sm leading-7 text-slate-300">
                We may suspend or terminate accounts that violate these terms, threaten platform security, or impair the experience of other learners. Users may also close their accounts through account settings or support channels.
              </p>
            </section>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
