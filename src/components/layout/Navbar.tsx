"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { DigitoraLogo } from "@/components/brand/DigitoraLogo";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      firstMenuLinkRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-crimson/55 md:border-charcoal/20">
      <div className="mx-auto flex h-16 md:h-20 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
        <Link
          href="/"
          aria-label="DIGITORA Home"
          className="relative z-50 flex items-center min-h-[44px] min-w-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
        >
          <DigitoraLogo sizeClass="h-10 w-10 md:h-14 md:w-14" priority />
        </Link>

        <div className="flex items-center gap-7 lg:gap-9">
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {siteConfig.navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={isActive}
                  className="nav-link-underline text-sm font-medium text-charcoal hover:text-crimson transition-colors"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center border border-charcoal bg-transparent px-5 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-crimson hover:bg-crimson hover:text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
          >
            Let&apos;s Talk
          </Link>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="relative z-50 inline-flex h-11 w-11 items-center justify-center border border-charcoal bg-cream text-charcoal lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Drawer */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-between bg-crimson text-cream px-5 py-7 lg:hidden overflow-y-auto transition-all duration-300 ease-out ${
          mobileOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-3 pointer-events-none"
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col">
          {siteConfig.navLinks.map((item, idx) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                ref={idx === 0 ? firstMenuLinkRef : undefined}
                href={item.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center min-h-[52px] border-b border-cream/25 py-3 font-display text-4xl sm:text-5xl uppercase tracking-tight transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-cream ${
                  isActive ? "opacity-100" : "opacity-90 hover:opacity-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 space-y-4 border-t border-cream/30 pt-6">
          <Link
            href="/contact"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => setMobileOpen(false)}
            className="flex w-full min-h-[48px] items-center justify-center border border-cream bg-cream px-6 py-3.5 text-base font-medium text-crimson hover:bg-burgundy hover:text-cream hover:border-burgundy transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cream"
          >
            Start a Project
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-cream/85">
            <a href={siteConfig.emailHref} tabIndex={mobileOpen ? 0 : -1}>
              {siteConfig.email}
            </a>
            <a href={siteConfig.phoneHref} tabIndex={mobileOpen ? 0 : -1}>
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
