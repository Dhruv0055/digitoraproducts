import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Workflow } from "lucide-react";
import { ScrollAmbientLight } from "@/components/motion/ScrollAmbientLight";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { processStages } from "@/config/process";

export const metadata: Metadata = {
  title: "Walkthrough",
  description:
    "See how DIGITORA takes your project from initial enquiry to live website and automated n8n follow-up.",
  alternates: { canonical: "/walkthrough" },
};

export default function WalkthroughPage() {
  return (
    <div className="relative min-h-screen bg-obsidian text-studio-text overflow-hidden">
      <ScrollAmbientLight />

      <section className="relative z-10 py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-12">
          <ScrollReveal variant="blur-in" className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-1.5 h-8" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <span
                  key={i}
                  style={{ animationDelay: `${i * -0.25}s` }}
                  className="signal-bar block w-1 h-6 rounded-full bg-mint/80"
                />
              ))}
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-mint">
              Project Walkthrough
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight">
              From enquiry to <span className="text-mint">follow-up.</span>
            </h1>
            <p className="text-base sm:text-lg text-studio-muted">
              Every website and automation we ship follows a clear, measurable
              four-stage delivery architecture.
            </p>
          </ScrollReveal>

          <ScrollReveal
            variant="fade-up"
            staggerSelector=".step-card"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {processStages.map((step) => (
              <div
                key={step.number}
                className="step-card rounded-2xl border border-studio-line bg-surface/90 p-6 transition-all hover:border-mint/50"
              >
                <span className="font-mono text-xs text-mint">
                  {step.number}
                </span>
                <h2 className="mt-3 font-display text-xl font-semibold text-studio-text">
                  {step.title}
                </h2>
                <p className="mt-2 text-sm text-studio-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </ScrollReveal>

          <ScrollReveal
            variant="fade-up"
            className="mt-14 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/n8n-nodes"
              className="inline-flex items-center gap-2 rounded-xl border border-mint/40 bg-mint/10 px-6 py-3.5 text-sm font-semibold text-mint transition-all hover:bg-mint hover:text-obsidian"
            >
              <Workflow className="h-4 w-4" aria-hidden="true" />
              <span>Explore n8n Nodes</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-mint px-6 py-3.5 text-sm font-semibold text-obsidian transition-all hover:bg-mint-bright"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
