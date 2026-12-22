"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Workflow } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { N8nWorkflowCanvas } from "@/components/n8n/N8nWorkflowCanvas";
import { CustomNodesGrid } from "@/components/n8n/CustomNodesGrid";

export function N8nShowcaseSection() {
  return (
    <section
      id="n8n-workflows"
      className="relative z-10 border-y border-studio-line/70 bg-[#0d1110]/85 py-12 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <ScrollReveal
          variant="fade-up"
          className="flex flex-col gap-4 sm:gap-6 md:flex-row md:items-end md:justify-between mb-8 sm:mb-12"
        >
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-studio-text leading-[1.06]">
              Real n8n workflows &amp;{" "}
              <span className="text-mint">custom nodes.</span>
            </h2>
            <p className="text-base sm:text-lg text-studio-muted leading-relaxed">
              Every enquiry, booking, and invoice runs on live n8n pipelines
              with custom-built Digitora nodes. Click any node below to inspect
              its real payload.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-3">
            <Link
              href="/work#n8n-workflows"
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border border-mint/40 bg-mint/10 px-5 py-3 text-sm font-semibold text-mint transition-all hover:bg-mint hover:text-obsidian"
            >
              <Workflow className="h-4 w-4" aria-hidden="true" />
              <span>View n8n Workflow Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/n8n-nodes"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-mint hover:underline underline-offset-4"
            >
              <span>Explore Custom n8n Nodes</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="scale-in" delay={0.1}>
          <N8nWorkflowCanvas />
        </ScrollReveal>

        <div className="mt-10 sm:mt-16">
          <ScrollReveal
            variant="fade-up"
            className="flex items-center justify-between gap-4 mb-6"
          >
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-studio-text">
                Custom Digitora n8n Nodes
              </h3>
              <p className="text-sm text-studio-muted mt-1">
                Purpose-built community &amp; enterprise nodes engineered for
                production reliability.
              </p>
            </div>
            <Link
              href="/n8n-nodes"
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-mint hover:underline underline-offset-4"
            >
              <span>View all 6 nodes</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" staggerSelector=".n8n-custom-card">
            <CustomNodesGrid />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
