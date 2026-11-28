"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { DigitoraLogo } from "@/components/brand/DigitoraLogo";
import { siteConfig } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-burgundy text-cream overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-8 sm:px-8 lg:px-12 lg:pt-20">
        {/* Top Row: Logo & Navigation Columns */}
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" aria-label="DIGITORA Home" className="inline-block">
              <DigitoraLogo sizeClass="h-24 w-24" />
            </Link>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-rose mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/85">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-offwhite transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-rose mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/85">
              <li>
                <Link
                  href="/services/website-development"
                  className="hover:text-offwhite transition-colors"
                >
                  Website Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ai-automation"
                  className="hover:text-offwhite transition-colors"
                >
                  AI &amp; Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/services/web-design-and-ui-ux"
                  className="hover:text-offwhite transition-colors"
                >
                  Design &amp; SEO
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-rose mb-4">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/85">
              <li>
                <a href={siteConfig.emailHref} className="hover:text-offwhite transition-colors">
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={siteConfig.phoneHref} className="hover:text-offwhite transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-offwhite transition-colors"
                >
                  Instagram: {siteConfig.social.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-offwhite transition-colors"
                >
                  WhatsApp ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal, Copyright & Back to Top */}
        <div className="flex flex-col justify-between gap-4 border-t border-cream/20 pt-5 text-xs text-cream/75 sm:flex-row sm:items-center">
          <p>© {currentYear} DIGITORA. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-offwhite transition-colors">
              Privacy Policy
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 text-cream/85 hover:text-offwhite transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Oversized Wordmark */}
        <div className="mt-8 border-t border-cream/20 pt-4 select-none overflow-hidden">
          <p
            aria-hidden="true"
            className="font-display text-[19vw] sm:text-[18.5vw] leading-[0.82] tracking-[-0.02em] text-cream text-center uppercase"
          >
            DIGITORA
          </p>
        </div>
      </div>
    </footer>
  );
}
