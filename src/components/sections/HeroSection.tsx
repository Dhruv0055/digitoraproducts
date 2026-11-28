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
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".hero-wordmark", {
            y: 24,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });

          gsap.from(".hero-stagger", {
            y: 18,
            opacity: 0,
            stagger: 0.08,
            duration: 0.55,
            delay: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative bg-cream text-charcoal border-b border-charcoal/20"
    >
      <div className="mx-auto max-w-[1440px] px-4 pt-5 pb-12 sm:px-8 sm:pt-8 sm:pb-16 lg:px-12 lg:pb-20">
        {/* Oversized DIGITORA Wordmark */}
        <div className="border-b border-charcoal/25 pb-3 sm:pb-4">
          <h1 className="hero-wordmark font-display text-[17vw] xl:text-[16.2vw] leading-[0.86] tracking-[-0.025em] text-crimson uppercase select-none text-center sm:text-left">
            DIGITORA
          </h1>
        </div>

        {/* Asymmetric Two-Column Composition */}
        <div className="mt-8 sm:mt-14 grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="hero-stagger font-display text-[clamp(2.5rem,7.2vw,6.75rem)] leading-[0.92] tracking-[-0.015em] uppercase">
              <p className="text-charcoal">WE DESIGN.</p>
              <p className="text-crimson">WE DEVELOP.</p>
              <p className="text-burgundy">WE AUTOMATE.</p>
            </div>

            <p className="hero-stagger max-w-lg text-[15px] sm:text-lg leading-relaxed text-charcoal/85">
              We build websites, custom software and AI automation systems that
              help businesses work smarter and grow online.
            </p>

            <div className="hero-stagger flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center justify-center border border-crimson bg-crimson px-7 py-3 text-[15px] font-medium text-cream transition-colors hover:bg-burgundy hover:border-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
              >
                Start a Project
              </Link>
              <Link
                href="/work"
                className="inline-flex min-h-[48px] items-center justify-center border border-charcoal px-7 py-3 text-[15px] font-medium text-charcoal transition-colors hover:border-crimson hover:text-crimson focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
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
