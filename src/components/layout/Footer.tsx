"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-obsidian text-studio-text pt-8 pb-20 sm:pb-8 px-4 sm:px-8 lg:px-12 border-t border-studio-line/70">
      <div className="mx-auto max-w-[1320px]">
        {/* Top Zone: Wavy-Edged Grid Banner (Bitesized Footer Architecture) */}
        <div className="relative overflow-hidden">
          {/* Top Sine-Wave Scallop Mask */}
          <svg
            viewBox="0 0 1200 28"
            preserveAspectRatio="none"
            className="block w-full h-5 sm:h-7 text-[#1c3528]"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M0,28 L0,14 Q25,0 50,14 T100,14 T150,14 T200,14 T250,14 T300,14 T350,14 T400,14 T450,14 T500,14 T550,14 T600,14 T650,14 T700,14 T750,14 T800,14 T850,14 T900,14 T950,14 T1000,14 T1050,14 T1100,14 T1150,14 T1200,14 L1200,28 Z"
            />
          </svg>

          {/* Orthogonal Tile Grid Body */}
          <div
            className="relative bg-[#1c3528] px-4 py-8 sm:px-10 sm:py-16 lg:py-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(152, 249, 159, 0.22) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(152, 249, 159, 0.22) 1.5px, transparent 1.5px)",
              backgroundSize: "96px 96px",
            }}
          >
            <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 sm:gap-8 md:flex-row">
              {/* Left Ticket Badge */}
              <Link
                href="/contact"
                className="group relative -rotate-6 bg-mint px-6 py-3.5 text-obsidian transition-transform hover:rotate-0 hover:scale-105"
                style={{
                  clipPath:
                    "polygon(0% 0%, 100% 0%, 100% 35%, 94% 50%, 100% 65%, 100% 100%, 0% 100%, 0% 65%, 6% 50%, 0% 35%)",
                }}
              >
                <div className="border border-obsidian/80 px-3 py-1.5 text-center">
                  <div className="flex items-center justify-center gap-1.5 font-display text-xs font-bold tracking-wider uppercase">
                    <span>RESERVE</span>
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-obsidian text-[10px] text-mint">
                      !
                    </span>
                  </div>
                  <div className="my-1 h-[1.5px] w-full bg-obsidian/80" />
                  <span className="font-mono text-xs font-bold">
                    Your Build
                  </span>
                </div>
              </Link>

              {/* Center Hero CTA Pill with 3D Extrusion */}
              <Link
                href="/contact"
                className="group relative inline-flex flex-col items-center justify-center rounded-full border-[4px] border-obsidian bg-mint px-7 py-4 sm:px-14 sm:py-6 text-obsidian shadow-[0_12px_0_#070a08] transition-all hover:translate-y-1 hover:shadow-[0_8px_0_#070a08] active:translate-y-2 active:shadow-[0_4px_0_#070a08]"
              >
                <span className="font-display text-xl sm:text-4xl font-bold tracking-tight whitespace-nowrap">
                  Let&apos;s make together
                </span>
                <svg
                  viewBox="0 0 200 14"
                  className="mt-1 h-2.5 w-36 sm:w-44 text-obsidian"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 10 C60 3, 140 3, 196 8"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </Link>

              {/* Right Starburst Seal Badge */}
              <Link
                href="/review"
                className="group relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center transition-transform hover:scale-105 hover:rotate-6"
              >
                <svg
                  viewBox="0 0 120 120"
                  className="absolute inset-0 h-full w-full text-offwhite"
                  aria-hidden="true"
                >
                  <polygon
                    fill="currentColor"
                    points="60,2 69,17 85,8 86,25 104,23 97,39 115,45 102,58 115,72 98,78 104,95 87,93 85,110 69,102 60,117 51,102 35,110 33,93 16,95 22,78 5,72 18,58 5,45 23,39 16,23 34,25 35,8 51,17"
                  />
                </svg>
                <span className="relative z-10 -rotate-12 text-center font-display text-xs sm:text-sm font-bold leading-tight text-obsidian">
                  Free
                  <br />
                  Audit!
                </span>
              </Link>
            </div>
          </div>

          {/* Bottom Sine-Wave Scallop Mask */}
          <svg
            viewBox="0 0 1200 28"
            preserveAspectRatio="none"
            className="block w-full h-5 sm:h-7 text-[#1c3528] rotate-180"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M0,28 L0,14 Q25,0 50,14 T100,14 T150,14 T200,14 T250,14 T300,14 T350,14 T400,14 T450,14 T500,14 T550,14 T600,14 T650,14 T700,14 T750,14 T800,14 T850,14 T900,14 T950,14 T1000,14 T1050,14 T1100,14 T1150,14 T1200,14 L1200,28 Z"
            />
          </svg>
        </div>

        {/* Middle-Right Tagline Block */}
        <div className="mt-10 sm:mt-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-studio-muted">
            <Link href="/services" className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-mint transition-colors">
              Services
            </Link>
            <Link href="/work" className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-mint transition-colors">
              Our Work
            </Link>
            <Link href="/n8n-nodes" className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-mint transition-colors">
              n8n Nodes
            </Link>
            <Link href="/walkthrough" className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-mint transition-colors">
              Walkthrough
            </Link>
            <Link href="/contact" className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-mint transition-colors">
              Contact
            </Link>
            <Link href="/privacy-policy" className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-mint transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-mint transition-colors">
              Terms
            </Link>
            <Link href="/refund-policy" className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-mint transition-colors">
              Refund Policy
            </Link>
          </div>

          <p className="max-w-lg text-base sm:text-lg font-medium leading-snug text-studio-text lg:text-right">
            From Custom Websites To Production n8n Automations,
            <br className="hidden sm:inline" /> There&apos;s A System Built For
            Your Business.
          </p>
        </div>

        {/* Bottom Bar: Oversized Brand Wordmark (Left) + Social Icons & Copyright (Right) */}
        <div className="mt-8 sm:mt-16 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-3 group"
            aria-label="DIGITORA Home"
          >
            <span className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-offwhite leading-none group-hover:text-mint transition-colors">
              digitora
            </span>
          </Link>

          <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-4">
            <span className="font-mono text-xs text-studio-muted">
              &copy; {currentYear} DIGITORA
            </span>

            <div className="flex items-center gap-3">
              <a
                href={siteConfig.emailHref}
                aria-label="Email DIGITORA"
                className="flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-studio-line text-studio-text transition-colors hover:border-mint hover:text-mint"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.phoneHref}
                aria-label="Call DIGITORA"
                className="flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-studio-line text-studio-text transition-colors hover:border-mint hover:text-mint"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DIGITORA on Instagram"
                className="flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-studio-line text-studio-text transition-colors hover:border-mint hover:text-mint"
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
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
