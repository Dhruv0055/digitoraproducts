import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles, Workflow } from "lucide-react";
import { ScrollAmbientLight } from "@/components/motion/ScrollAmbientLight";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { N8nWorkflowCanvas } from "@/components/n8n/N8nWorkflowCanvas";
import { CustomNodesGrid } from "@/components/n8n/CustomNodesGrid";

export const metadata: Metadata = {
  title: "n8n Workflows & Custom Nodes",
  description:
    "Explore DIGITORA's animated production n8n workflows and custom-built n8n nodes for WhatsApp AI, lead scoring, clinic bookings, GST invoicing, and CRM sync.",
  alternates: { canonical: "/n8n-nodes" },
};

export default function N8nNodesPage() {
  return (
    <div className="relative min-h-screen bg-obsidian text-studio-text overflow-hidden">
      <ScrollAmbientLight />

      {/* Hero */}
      <section className="relative z-10 border-b border-studio-line/70 pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <ScrollReveal variant="blur-in" className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-mint">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              DIGITORA Automation Architecture
            </span>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-studio-text leading-[1.03]">
              Production <span className="text-mint">n8n workflows</span> &amp;
              custom nodes.
            </h1>
            <p className="text-base sm:text-xl text-studio-muted leading-relaxed">
              We don&apos;t just wire basic webhooks—we engineer custom TypeScript
              n8n nodes, multi-branch AI agents, and fault-tolerant CRM
              pipelines tailored to your business operations.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contact?service=AI%20Automation"
                className="inline-flex items-center gap-2 rounded-xl bg-mint px-6 py-3.5 text-sm font-semibold text-obsidian transition-all hover:bg-mint-bright"
              >
                <span>Build Your n8n Pipeline</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#custom-nodes-directory"
                className="inline-flex items-center gap-2 rounded-xl border border-studio-line bg-surface px-5 py-3.5 text-sm font-medium text-studio-text transition-colors hover:border-mint/50"
              >
                <Workflow className="h-4 w-4 text-mint" aria-hidden="true" />
                <span>Browse Custom Nodes</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Interactive Multi-Preset n8n Canvas */}
      <section className="relative z-10 py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <ScrollReveal variant="fade-up" className="mb-10 max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-mint">
              Live Execution Canvas
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Switch between real production pipelines.
            </h2>
            <p className="text-sm sm:text-base text-studio-muted">
              Select a workflow preset, hit Execute Workflow, and click any node
              to inspect its parameters and live JSON output.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="scale-in">
            <N8nWorkflowCanvas allowPresetSwitch />
          </ScrollReveal>
        </div>
      </section>

      {/* Full Custom Nodes Directory */}
      <section
        id="custom-nodes-directory"
        className="relative z-10 border-t border-studio-line/70 bg-[#0d1110]/80 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <ScrollReveal variant="fade-up" className="mb-12 max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-mint">
              @digitora/n8n-nodes-*
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Custom n8n Nodes Library
            </h2>
            <p className="text-base text-studio-muted leading-relaxed">
              Each custom node is packaged with strict TypeScript schemas,
              credential encryption, and automatic retry handling.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" staggerSelector=".n8n-custom-card">
            <CustomNodesGrid />
          </ScrollReveal>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative z-10 border-t border-studio-line/70 py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <ScrollReveal
            variant="scale-in"
            className="rounded-3xl border border-mint/25 bg-gradient-to-br from-surface via-surface to-[#16241b] p-8 sm:p-14 text-center"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-mint mb-3">
              Custom Node Engineering
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-studio-text max-w-2xl mx-auto">
              Need a custom n8n node for your internal API?
            </h2>
            <p className="mt-4 text-base text-studio-muted max-w-xl mx-auto">
              We build private &amp; community n8n nodes, AI agent workflows, and
              end-to-end business automations.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href="/contact?service=AI%20Automation"
                className="inline-flex items-center gap-2.5 rounded-xl bg-mint px-7 py-4 text-sm font-semibold text-obsidian transition-all hover:bg-mint-bright"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
