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
      mm.add("(prefers-reduced-motion: no-preference)", () => {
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
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={containerRef}
      className="bg-cream text-charcoal border-b border-charcoal/20"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mb-14">
          <h2 className="font-display text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.88] tracking-[-0.02em] uppercase text-charcoal">
            HOW WE <span className="text-crimson">WORK</span>
          </h2>
        </div>

        <div className="relative pl-8 sm:pl-14">
          <div
            className="absolute left-3 sm:left-5 top-2 bottom-2 w-px border-l border-dashed border-charcoal/30"
            aria-hidden="true"
          />

          <div
            ref={threadRef}
            className="absolute left-[11px] sm:left-[19px] top-2 bottom-2 w-[2px] origin-top bg-crimson"
            aria-hidden="true"
          />

          <div className="border-t border-charcoal">
            {processStages.map((stage) => (
              <div
                key={stage.number}
                className="relative grid grid-cols-1 gap-4 border-b border-charcoal/25 py-8 sm:py-9 lg:grid-cols-12 lg:items-baseline"
              >
                <span
                  className="absolute -left-[26px] sm:-left-[42px] top-10 flex h-4 w-4 items-center justify-center border border-crimson bg-cream"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 bg-crimson" />
                </span>

                <div className="lg:col-span-4 flex items-baseline gap-4">
                  <span className="font-mono text-sm text-crimson">
                    {stage.number}
                  </span>
                  <h3 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-charcoal">
                    {stage.title}
                  </h3>
                </div>

                <div className="lg:col-span-4">
                  <p className="text-base font-medium text-charcoal">
                    {stage.description}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <p className="text-sm leading-relaxed text-charcoal/75">
                    {stage.detail}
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
