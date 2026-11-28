"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";

const WORKFLOW_NODES = [
  {
    code: "01",
    label: "Customer Inquiry",
    detail:
      "Web forms, WhatsApp messages, or chat widgets capture client requests immediately.",
  },
  {
    code: "02",
    label: "AI Agent",
    detail:
      "An AI assistant answers common questions from your approved information and gathers project details.",
  },
  {
    code: "03",
    label: "Lead Qualification",
    detail:
      "Service type, urgency, and scope are organized into structured fields and routed by priority.",
  },
  {
    code: "04",
    label: "CRM Update",
    detail:
      "Contact records and conversation summaries are saved automatically into your CRM or database.",
  },
  {
    code: "05",
    label: "Automated Follow-up",
    detail:
      "Confirmations, scheduling links, and team notifications are sent automatically.",
  },
];

export function AutomationFeatureSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = WORKFLOW_NODES[activeIdx];

  return (
    <section className="relative bg-crimson text-cream border-b border-charcoal/20 overflow-hidden">
      <div className="crimson-grid-bg pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end mb-10 sm:mb-12">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(2.5rem,8vw,7.5rem)] leading-[0.88] tracking-[-0.02em] uppercase text-cream">
              <span className="block">WORK LESS.</span>
              <span className="block text-burgundy">DO MORE.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <p className="text-[15px] sm:text-lg leading-relaxed text-cream/95">
              We build automation systems that connect your tools, reduce
              repetitive work, and simplify daily operations.
            </p>
            <Link
              href="/services/ai-automation"
              className="inline-flex min-h-[44px] items-center border border-cream px-6 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-cream hover:text-crimson"
            >
              Explore AI Automation ↗
            </Link>
          </div>
        </div>

        <div className="border border-cream/40 bg-burgundy/40 p-4 sm:p-7">
          <p className="font-mono text-xs text-cream/80 mb-4">
            Example workflow (tap any step to inspect)
          </p>

          {/* Vertical on mobile/tablet, horizontal on desktop */}
          <div className="flex flex-col lg:grid lg:grid-cols-5 gap-2 items-stretch">
            {WORKFLOW_NODES.map((node, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <div
                  key={node.code}
                  className="flex flex-col lg:flex-row items-stretch"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={isSelected}
                    className={`flex-1 min-h-[52px] p-4 text-left border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cream ${
                      isSelected
                        ? "border-cream bg-cream text-crimson"
                        : "border-cream/35 bg-burgundy/70 text-cream hover:border-cream"
                    }`}
                  >
                    <span className="block font-mono text-[11px] mb-1">
                      {node.code}
                    </span>
                    <p className="font-display text-xl sm:text-2xl uppercase leading-none">
                      {node.label}
                    </p>
                  </button>

                  {idx < WORKFLOW_NODES.length - 1 && (
                    <div
                      className="flex items-center justify-center py-1 lg:py-0 lg:px-1 text-cream/80"
                      aria-hidden="true"
                    >
                      <ArrowDown className="h-4 w-4 lg:hidden" />
                      <ArrowRight className="hidden lg:block h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-5 border-t border-dashed border-cream/30 pt-5">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-rose mb-1.5">
              {current.label}
            </p>
            <p className="max-w-3xl text-[15px] sm:text-base text-cream leading-relaxed">
              {current.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
