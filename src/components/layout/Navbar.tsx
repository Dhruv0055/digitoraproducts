"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { DigitoraLogo } from "@/components/brand/DigitoraLogo";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-charcoal/20">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          aria-label="DIGITORA Home"
          className="relative z-50 flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
        >
          <DigitoraLogo sizeClass="h-11 w-11 sm:h-14 sm:w-14" priority />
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
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="relative z-50 inline-flex h-10 w-10 items-center justify-center border border-charcoal bg-cream text-charcoal lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 top-20 z-40 flex flex-col justify-between bg-crimson text-cream px-6 py-8 lg:hidden overflow-y-auto"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {siteConfig.navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`border-b border-cream/25 py-4 font-display text-5xl uppercase tracking-tight transition-opacity ${
                    isActive ? "opacity-100" : "opacity-90 hover:opacity-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 space-y-5 border-t border-cream/30 pt-6">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center border border-cream bg-cream px-6 py-4 text-sm font-medium text-crimson hover:bg-burgundy hover:text-cream hover:border-burgundy transition-colors"
            >
              Let&apos;s Talk
            </Link>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-cream/85">
              <a href={siteConfig.emailHref}>{siteConfig.email}</a>
              <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
