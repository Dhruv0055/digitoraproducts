"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { faqItems } from "@/config/faq";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative z-10 border-b border-studio-line/70 py-20 sm:py-28">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-8 lg:px-12">
        <ScrollReveal variant="fade-up" className="text-center mb-12 space-y-3">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-mint">
            <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_10px_#98f99f]" />
            FAQ
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-studio-text">
            Common <span className="text-mint">questions.</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal
          variant="fade-up"
          staggerSelector=".faq-row"
          className="divide-y divide-studio-line border-y border-studio-line"
        >
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="faq-row">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span
                    className={`text-base sm:text-lg font-medium transition-colors ${
                      isOpen ? "text-mint" : "text-studio-text"
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 ${
                      isOpen
                        ? "rotate-45 border-mint text-mint"
                        : "border-studio-line text-studio-muted"
                    }`}
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm sm:text-base text-studio-muted leading-relaxed max-w-3xl">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
