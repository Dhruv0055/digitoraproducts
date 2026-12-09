"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDown, ArrowRight, Mail, Workflow } from "lucide-react";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-word", {
          y: 28,
          opacity: 0,
          filter: "blur(6px)",
          stagger: 0.08,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity,filter",
        });

        gsap.from(".hero-stagger", {
          y: 18,
          opacity: 0,
          stagger: 0.09,
          duration: 0.6,
          delay: 0.2,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative z-10 flex min-h-[calc(100svh-5rem)] flex-col justify-between overflow-hidden bg-mast/75 border-b border-studio-line/60 px-4 pt-12 pb-8 sm:px-8 lg:px-12"
    >
      {/* Floating Studio Tokens */}
      <span
        aria-hidden="true"
        style={{ "--r": "-14deg" } as React.CSSProperties}
        className="animate-drift pointer-events-none hidden sm:grid place-items-center absolute left-[10%] top-[26%] text-2xl lg:text-4xl font-mono text-mint/20 select-none"
      >
        {"{ }"}
      </span>
      <span
        aria-hidden="true"
        style={{ "--r": "-20deg", animationDelay: "-3s" } as React.CSSProperties}
        className="animate-drift pointer-events-none hidden sm:grid place-items-center absolute left-[18%] bottom-[24%] rounded-md border border-mint/20 px-2.5 py-1 text-base lg:text-xl font-mono text-mint/20 select-none"
      >
        &lt;/&gt;
      </span>
      <span
        aria-hidden="true"
        style={{ "--r": "16deg", animationDelay: "-2s" } as React.CSSProperties}
        className="animate-drift pointer-events-none hidden sm:grid place-items-center absolute right-[13%] top-[22%] rounded-md border border-mint/20 px-2.5 py-1 text-base lg:text-xl font-mono text-mint/20 select-none"
      >
        n8n
      </span>
      <span
        aria-hidden="true"
        style={{ "--r": "8deg", animationDelay: "-5s" } as React.CSSProperties}
        className="animate-drift pointer-events-none hidden sm:grid place-items-center absolute right-[11%] bottom-[22%] text-2xl lg:text-4xl font-mono text-mint/20 select-none"
      >
        &#10035;
      </span>

      <div />

      {/* Center Hero Typography */}
      <div className="relative z-10 mx-auto max-w-5xl text-center py-10">
        <p className="hero-stagger inline-flex items-center gap-2 text-xs sm:text-sm font-medium tracking-tight text-studio-muted mb-5">
          <span>Your business</span>
          <span className="text-mint">/</span>
          <span>Our studio</span>
        </p>

        <h1 className="font-display text-[clamp(2.6rem,6vw,5.6rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-offwhite">
          <span className="hero-word block">Websites that connect</span>
          <span className="hero-word block mt-1.5 bg-gradient-to-r from-[#f8fff9] via-[#d6f1d8] to-[#98f99f] bg-clip-text text-transparent drop-shadow-[0_0_16px_rgba(152,249,159,0.22)]">
            Automate the follow-up
          </span>
        </h1>

        <p className="hero-stagger mx-auto mt-6 max-w-xl text-sm sm:text-base lg:text-lg text-studio-muted leading-relaxed">
          We design high-converting websites and engineer custom n8n AI
          automation workflows so every enquiry turns into a conversation.
        </p>

        <div className="hero-stagger mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 rounded-xl bg-[#eef3e9] p-1.5 pl-5 text-sm font-semibold text-[#131d15] shadow-[0_6px_24px_rgba(152,249,159,0.18)] transition-all hover:bg-white hover:scale-[1.02]"
          >
            <span>Start a project</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#a5ffa9] to-[#6ae783] text-[#15351e]">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/n8n-nodes"
            className="inline-flex items-center gap-2 rounded-xl border border-studio-line bg-surface/80 px-5 py-3 text-sm font-medium text-studio-text transition-colors hover:border-mint/50 hover:text-mint"
          >
            <Workflow className="h-4 w-4 text-mint" aria-hidden="true" />
            <span>Explore n8n Nodes</span>
          </Link>
        </div>
      </div>

      {/* Hero Footer Bar (No Try Demo) */}
      <div className="hero-stagger relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 pt-6 text-xs text-studio-muted">
        <div className="flex items-center gap-3">
          <span>Follow us</span>
          <a
            href={siteConfig.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="DIGITORA on Instagram"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-studio-line text-studio-text transition-colors hover:border-mint hover:text-mint"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 fill-none stroke-current"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
            </svg>
          </a>
          <a
            href={siteConfig.emailHref}
            aria-label="Email DIGITORA"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-studio-line text-studio-text transition-colors hover:border-mint hover:text-mint"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <a
          href="#n8n-workflows"
          className="inline-flex items-center gap-1.5 text-studio-muted hover:text-mint transition-colors"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
