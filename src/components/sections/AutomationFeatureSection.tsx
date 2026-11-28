"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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

      <div className="relative mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end mb-14">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(3.75rem,9vw,8.5rem)] leading-[0.86] tracking-[-0.02em] uppercase text-cream">
              <span className="block">WORK LESS.</span>
              <span className="block text-burgundy">DO MORE.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <p className="text-base sm:text-lg leading-relaxed text-cream/95">
              We build automation systems that connect your tools, reduce
              repetitive work, and simplify daily operations.
            </p>
            <Link
              href="/services/ai-automation"
              className="inline-flex items-center border border-cream px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-cream hover:text-crimson"
            >
              Explore AI Automation ↗
            </Link>
          </div>
        </div>

        <div className="border border-cream/40 bg-burgundy/40 p-5 sm:p-8">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-5 lg:gap-2 items-stretch">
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
                    className={`flex-1 p-4 sm:p-5 text-left border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cream ${
                      isSelected
                        ? "border-cream bg-cream text-crimson"
                        : "border-cream/35 bg-burgundy/70 text-cream hover:border-cream"
                    }`}
                  >
                    <span className="block font-mono text-[11px] mb-2">
                      {node.code}
                    </span>
                    <p className="font-display text-2xl sm:text-[1.6rem] uppercase leading-none">
                      {node.label}
                    </p>
                  </button>

                  {idx < WORKFLOW_NODES.length - 1 && (
                    <div
                      className="hidden lg:flex items-center justify-center px-1 text-cream/80"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 border-t border-dashed border-cream/30 pt-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-rose mb-2">
              {current.label}
            </p>
            <p className="max-w-3xl text-base sm:text-lg text-cream leading-relaxed">
              {current.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
