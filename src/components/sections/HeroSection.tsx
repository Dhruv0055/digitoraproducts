"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDown, ArrowRight, Mail, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-word", {
          y: 24,
          opacity: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        gsap.from(".hero-stagger", {
          y: 16,
          opacity: 0,
          stagger: 0.08,
          duration: 0.55,
          delay: 0.15,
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
      className="relative z-10 flex min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] flex-col justify-center sm:justify-between overflow-hidden bg-mast/75 border-b border-studio-line/70 px-4 pt-6 pb-8 sm:px-8 sm:pt-12 lg:px-12"
    >
      <div className="hidden sm:block" />

      {/* Center Hero Typography */}
      <div className="relative z-10 mx-auto max-w-5xl text-center py-4 sm:py-10">
        <p className="hero-stagger inline-flex items-center gap-2 text-xs sm:text-sm font-medium tracking-tight text-studio-muted mb-5">
          <span>Your business</span>
          <span className="text-mint">/</span>
          <span>Our studio</span>
        </p>

        <h1 className="font-display text-[clamp(2.4rem,5.8vw,5.4rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-offwhite">
          <span className="hero-word block">Websites that connect</span>
          <span className="hero-word block mt-1.5 text-mint">
            Automate the follow-up
          </span>
        </h1>

        <p className="hero-stagger mx-auto mt-6 max-w-xl text-sm sm:text-base lg:text-lg text-studio-muted leading-relaxed">
          We build custom websites, n8n workflows, and AI chatbots that turn
          every visitor enquiry into a real customer conversation.
        </p>

        <div className="hero-stagger mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-mint px-6 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-offwhite"
          >
            <span>Start a project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-studio-line bg-surface px-6 py-3 text-sm font-medium text-studio-text transition-colors hover:border-mint hover:text-mint"
          >
            <MessageSquare className="h-4 w-4 text-mint" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Hero Footer Bar */}
      <div className="hero-stagger relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 pt-6 text-xs text-studio-muted">
        <div className="flex items-center gap-3">
          <span>Follow us</span>
          <a
            href={siteConfig.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="DIGITORA on Instagram"
            className="flex h-11 w-11 sm:h-7 sm:w-7 items-center justify-center rounded-full border border-studio-line text-studio-text transition-colors hover:border-mint hover:text-mint"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 sm:h-3.5 sm:w-3.5 fill-none stroke-current"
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
            className="flex h-11 w-11 sm:h-7 sm:w-7 items-center justify-center rounded-full border border-studio-line text-studio-text transition-colors hover:border-mint hover:text-mint"
          >
            <Mail className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          </a>
        </div>

        <a
          href="#services"
          className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 text-studio-muted hover:text-mint transition-colors"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
