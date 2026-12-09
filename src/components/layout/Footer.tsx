"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

function StippledLightSpireCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = 1200;
    const height = 420;
    canvas.width = width;
    canvas.height = height;

    ctx.clearRect(0, 0, width, height);

    // Deterministic pseudo-random for crisp stippled dithered light-spire
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const centerX = width * 0.5;

    // 3-peak spire envelope function (matching the Dribbble shot's silhouette)
    const getSpireHeight = (xNorm: number): number => {
      const dx = xNorm - 0.5;
      const mainPeak = Math.exp(-Math.pow(dx / 0.055, 2)) * 0.94;
      const leftPeak = Math.exp(-Math.pow((dx + 0.09) / 0.045, 2)) * 0.64;
      const rightPeak = Math.exp(-Math.pow((dx - 0.11) / 0.052, 2)) * 0.56;
      const baseShoulder = Math.exp(-Math.pow(dx / 0.28, 2)) * 0.24;
      return Math.min(1, mainPeak + leftPeak + rightPeak + baseShoulder);
    };

    // Draw dense stippled particles inside the spire + scattered stardust
    const totalParticles = 19000;
    for (let i = 0; i < totalParticles; i++) {
      const x = rand() * width;
      const xNorm = x / width;
      const maxH = getSpireHeight(xNorm) * height;
      const yFromBottom = Math.pow(rand(), 1.55) * maxH;
      const y = height - yFromBottom;

      const intensity = Math.max(0, 1 - yFromBottom / (maxH + 1));
      const size = rand() < 0.78 ? 1.35 : 2.1;

      if (intensity > 0.65) {
        ctx.fillStyle = `rgba(226, 255, 230, ${0.55 + rand() * 0.45})`;
      } else if (intensity > 0.3) {
        ctx.fillStyle = `rgba(152, 249, 159, ${0.35 + rand() * 0.5})`;
      } else {
        ctx.fillStyle = `rgba(122, 214, 134, ${0.15 + rand() * 0.35})`;
      }

      ctx.fillRect(x, y, size, size);
    }

    // Scattered ambient dust/stars across the upper area
    for (let i = 0; i < 420; i++) {
      const x = rand() * width;
      const y = rand() * height * 0.85;
      const distFromCenter = Math.abs(x - centerX) / width;
      const alpha = Math.max(0.08, 0.45 - distFromCenter * 0.5) * rand();
      ctx.fillStyle = `rgba(214, 241, 216, ${alpha})`;
      ctx.fillRect(x, y, 1.3, 1.3);
    }
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[320px] sm:h-[380px] w-full object-cover opacity-90"
    />
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 overflow-hidden border-t border-studio-line/70 bg-[#0b0e0d] text-studio-text">
      <div className="relative mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 lg:px-12 lg:pt-20">
        {/* Top Zone: Brand Identity + 4 Navigation Columns */}
        <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Brand Block */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-offwhite"
            >
              <span className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#d1ffca] to-[#6ce882] shadow-[0_0_16px_rgba(152,249,159,0.28)]">
                <span className="h-4 w-4 rounded-r-full border-[2.5px] border-[#132819]" />
              </span>
              <span>DIGITORA</span>
            </Link>

            <p className="max-w-[30ch] text-sm leading-relaxed text-studio-muted">
              Websites that connect &amp; AI automation systems built to ship
              fast, every single day.
            </p>

            <div className="flex items-center gap-3 pt-1 text-studio-muted">
              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DIGITORA on Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-studio-line bg-surface/60 transition-colors hover:border-mint hover:text-mint"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-none stroke-current"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>

              <a
                href={siteConfig.emailHref}
                aria-label="Email DIGITORA"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-studio-line bg-surface/60 transition-colors hover:border-mint hover:text-mint"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.phoneHref}
                aria-label="Call DIGITORA"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-studio-line bg-surface/60 transition-colors hover:border-mint hover:text-mint"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right 4 Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-studio-muted/75 mb-4">
                Services
              </h3>
              <ul className="space-y-3 text-sm text-studio-text/90">
                <li>
                  <Link
                    href="/services/website-development"
                    className="hover:text-mint transition-colors"
                  >
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/ai-automation"
                    className="hover:text-mint transition-colors"
                  >
                    AI Automation
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/web-design-and-ui-ux"
                    className="hover:text-mint transition-colors"
                  >
                    UI/UX Design
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/custom-software-development"
                    className="hover:text-mint transition-colors"
                  >
                    Custom Software
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-studio-muted/75 mb-4">
                Studio
              </h3>
              <ul className="space-y-3 text-sm text-studio-text/90">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-mint transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/work"
                    className="hover:text-mint transition-colors"
                  >
                    Our Work
                  </Link>
                </li>
                <li>
                  <Link
                    href="/n8n-nodes"
                    className="hover:text-mint transition-colors"
                  >
                    n8n Nodes
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-mint transition-colors"
                  >
                    Start a Project
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-studio-muted/75 mb-4">
                Resources
              </h3>
              <ul className="space-y-3 text-sm text-studio-text/90">
                <li>
                  <Link
                    href="/walkthrough"
                    className="hover:text-mint transition-colors"
                  >
                    Walkthrough
                  </Link>
                </li>
                <li>
                  <Link
                    href="/review"
                    className="hover:text-mint transition-colors"
                  >
                    Free Review
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="hover:text-mint transition-colors"
                  >
                    All Services
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-studio-muted/75 mb-4">
                Legal
              </h3>
              <ul className="space-y-3 text-sm text-studio-text/90">
                <li>
                  <Link
                    href="/privacy-policy"
                    className="hover:text-mint transition-colors"
                  >
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-of-service"
                    className="hover:text-mint transition-colors"
                  >
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Middle Utility / Metadata Row (whitespace separated, no border) */}
        <div className="relative z-10 mt-14 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-studio-muted">
          <p>&copy; {currentYear} {siteConfig.name}. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-3">
            <span>
              Crafted with <span className="text-mint">&hearts;</span> by{" "}
              <span className="underline underline-offset-4 text-studio-text">
                DIGITORA Studio
              </span>
            </span>
            <span className="text-studio-line">·</span>
            <a
              href={siteConfig.emailHref}
              className="hover:text-mint transition-colors"
            >
              {siteConfig.email}
            </a>
          </p>
        </div>

        {/* Bottom Atmospheric Stippled Light-Spire + Giant Wordmark */}
        <div className="relative mt-10 pt-24 sm:pt-32 lg:pt-40 pb-0 select-none">
          <StippledLightSpireCanvas />
          <div className="relative z-10 w-full overflow-hidden">
            <p
              aria-hidden="true"
              className="font-display font-bold text-center text-offwhite leading-[0.82] tracking-[-0.045em] text-[18.5vw] lg:text-[15.2vw] translate-y-[6%]"
            >
              DIGITORA
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
