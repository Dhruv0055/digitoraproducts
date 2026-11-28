"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { faqItems } from "@/config/faq";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-cream text-charcoal border-b border-charcoal/20"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(3.25rem,6vw,5.5rem)] leading-[0.88] tracking-[-0.02em] uppercase text-charcoal">
              COMMON <span className="text-crimson block">QUESTIONS</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/75">
              Straightforward answers about our services, process, and ongoing
              support.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-charcoal">
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.number}
                  className="border-b border-charcoal/25"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-xs text-crimson">
                        {item.number}
                      </span>
                      <span className="font-sans text-lg sm:text-xl font-medium text-charcoal">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
                        isOpen
                          ? "border-crimson bg-crimson text-cream"
                          : "border-charcoal/30 text-charcoal"
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${idx}`}
                      className="pb-6 pl-9 sm:pl-12 pr-8 text-sm sm:text-base leading-relaxed text-charcoal/80"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
