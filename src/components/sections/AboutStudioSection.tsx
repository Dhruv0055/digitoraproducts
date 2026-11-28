import React from "react";
import Link from "next/link";

export function AboutStudioSection() {
  return (
    <section
      id="about"
      className="bg-cream text-charcoal border-b border-charcoal/20"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2.25rem,7vw,6.75rem)] leading-[0.9] tracking-[-0.02em] uppercase text-charcoal">
              ABOUT <span className="text-crimson">DIGITORA</span>
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-4 text-[15px] sm:text-lg leading-relaxed text-charcoal/85">
            <p className="font-medium text-charcoal">
              DIGITORA is an independent digital agency offering website
              development, design, AI automation and custom software solutions.
            </p>
            <p>
              We work with businesses to understand their requirements and build
              practical digital solutions tailored to their needs.
            </p>
            <p>
              Our focus is on good design, reliable development and
              straightforward communication.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center border border-charcoal px-6 py-2.5 text-sm font-medium text-charcoal hover:border-crimson hover:bg-crimson hover:text-cream transition-colors"
              >
                More About Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
