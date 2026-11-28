"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { AbstractDArtwork } from "@/components/brand/AbstractDArtwork";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-wordmark", {
          yPercent: 16,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });

        gsap.from(".hero-stagger", {
          y: 20,
          opacity: 0,
          stagger: 0.08,
          duration: 0.6,
          delay: 0.12,
          ease: "power3.out",
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative bg-cream text-charcoal border-b border-charcoal/20 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-4 pt-6 pb-16 sm:px-8 sm:pt-8 sm:pb-24 lg:px-12">
        {/* Oversized DIGITORA Wordmark */}
        <div className="overflow-hidden border-b border-charcoal/25 pb-4">
          <h1 className="hero-wordmark font-display text-[18.2vw] xl:text-[16.8vw] leading-[0.84] tracking-[-0.025em] text-crimson uppercase select-none text-center sm:text-left">
            DIGITORA
          </h1>
        </div>

        {/* Asymmetric Two-Column Composition */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-7">
            <div className="hero-stagger font-display text-[clamp(3.25rem,7.2vw,6.75rem)] leading-[0.9] tracking-[-0.015em] uppercase">
              <p className="text-charcoal">WE DESIGN.</p>
              <p className="text-crimson">WE DEVELOP.</p>
              <p className="text-burgundy">WE AUTOMATE.</p>
            </div>

            <p className="hero-stagger max-w-lg text-base sm:text-lg leading-relaxed text-charcoal/85">
              We build websites, custom software and AI automation systems that
              help businesses work smarter and grow online.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center border border-crimson bg-crimson px-7 py-3.5 text-sm font-medium text-cream transition-colors hover:bg-burgundy hover:border-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
              >
                Start a Project
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center border border-charcoal px-7 py-3.5 text-sm font-medium text-charcoal transition-colors hover:border-crimson hover:text-crimson focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
              >
                View Our Work
              </Link>
            </div>
          </div>

          <div className="hero-stagger lg:col-span-5">
            <AbstractDArtwork variant="hero" />
          </div>
        </div>
      </div>
    </section>
  );
}
