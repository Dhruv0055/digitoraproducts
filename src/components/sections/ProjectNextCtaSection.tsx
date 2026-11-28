import React from "react";
import Link from "next/link";

export function ProjectNextCtaSection() {
  return (
    <section className="relative bg-crimson text-cream border-b border-charcoal/20 overflow-hidden">
      <div className="crimson-grid-bg pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(3.75rem,9vw,8.5rem)] leading-[0.86] tracking-[-0.02em] uppercase text-cream">
              <span className="block">YOUR PROJECT</span>
              <span className="block text-burgundy">COULD BE NEXT.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <p className="text-base sm:text-lg leading-relaxed text-cream/95">
              Have a digital idea or business challenge? Let&apos;s build
              something meaningful together.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center border border-cream bg-cream px-7 py-4 font-mono text-xs uppercase tracking-[0.16em] text-crimson transition-colors hover:bg-burgundy hover:text-cream hover:border-burgundy"
            >
              START A PROJECT ↗
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
