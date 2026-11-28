"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { faqItems } from "@/config/faq";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="bg-cream text-charcoal border-b border-charcoal/20"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(2.25rem,6vw,5.25rem)] leading-[0.9] tracking-[-0.02em] uppercase text-charcoal">
              FREQUENTLY ASKED{" "}
              <span className="text-crimson block">QUESTIONS</span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-charcoal/75">
              Straightforward answers about our services, process, and support.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-charcoal">
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.number} className="border-b border-charcoal/25">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    className="flex w-full min-h-[56px] items-center justify-between gap-4 py-4 sm:py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                  >
                    <span className="font-sans text-base sm:text-xl font-medium text-charcoal">
                      {item.question}
                    </span>
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
                        isOpen
                          ? "border-crimson bg-crimson text-cream"
                          : "border-charcoal/30 text-charcoal"
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${idx}`}
                      className="pb-5 pr-8 text-[15px] sm:text-base leading-relaxed text-charcoal/80"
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
