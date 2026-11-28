"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processStages } from "@/config/process";

gsap.registerPlugin(ScrollTrigger);

export function ProcessTimelineSection() {
  const containerRef = useRef<HTMLElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (threadRef.current) {
            gsap.fromTo(
              threadRef.current,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: containerRef.current,
                  start: "top 65%",
                  end: "bottom 75%",
                  scrub: 0.4,
                },
              }
            );
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={containerRef}
      className="bg-cream text-charcoal border-b border-charcoal/20"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mb-10 sm:mb-12">
          <h2 className="font-display text-[clamp(2.25rem,7vw,6.75rem)] leading-[0.9] tracking-[-0.02em] uppercase text-charcoal">
            OUR <span className="text-crimson">PROCESS</span>
          </h2>
        </div>

        <div className="relative pl-7 sm:pl-12">
          <div
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-px border-l border-dashed border-charcoal/30"
            aria-hidden="true"
          />

          <div
            ref={threadRef}
            className="hidden md:block absolute left-[15px] top-2 bottom-2 w-[2px] origin-top bg-crimson"
            aria-hidden="true"
          />

          <div className="border-t border-charcoal">
            {processStages.map((stage) => (
              <div
                key={stage.number}
                className="relative grid grid-cols-1 gap-2 sm:gap-4 border-b border-charcoal/25 py-5 sm:py-7 lg:grid-cols-12 lg:items-baseline"
              >
                <span
                  className="absolute -left-[22px] sm:-left-[38px] top-6 sm:top-8 flex h-3.5 w-3.5 items-center justify-center border border-crimson bg-cream"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 bg-crimson" />
                </span>

                <div className="lg:col-span-5 flex items-baseline gap-3 sm:gap-4">
                  <span className="font-mono text-xs sm:text-sm text-crimson">
                    {stage.number}
                  </span>
                  <h3 className="font-display text-2xl sm:text-4xl uppercase tracking-tight text-charcoal">
                    {stage.title}
                  </h3>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-[15px] sm:text-base text-charcoal/85 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
