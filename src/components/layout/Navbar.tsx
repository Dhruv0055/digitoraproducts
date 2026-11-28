"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { DigitoraLogo } from "@/components/brand/DigitoraLogo";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback((restoreFocus = false) => {
    setMobileOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        toggleBtnRef.current?.focus();
      });
    }
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu(true);
        return;
      }

      if (e.key === "Tab" && overlayRef.current) {
        const focusables = Array.from(
          overlayRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen, closeMenu]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-crimson/55 md:border-charcoal/20">
        <div className="mx-auto flex h-16 md:h-20 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
          <Link
            href="/"
            aria-label="DIGITORA Home"
            className="flex items-center min-h-[44px] min-w-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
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
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-charcoal bg-cream text-charcoal lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Viewport Mobile Overlay (rendered outside <header> so backdrop-filter never traps fixed positioning) */}
      <div
        ref={overlayRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 top-0 left-0 z-[100] flex h-[100dvh] w-full flex-col justify-between bg-cream text-charcoal lg:hidden overflow-y-auto transition-all duration-200 ease-out ${
          mobileOpen
            ? "opacity-100 translate-y-0 pointer-events-auto visible"
            : "opacity-0 -translate-y-2 pointer-events-none invisible"
        }`}
      >
        {/* Dedicated Mobile Menu Top Bar */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-crimson/55 bg-cream px-4 sm:px-8">
          <Link
            href="/"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => closeMenu(false)}
            aria-label="DIGITORA Home"
            className="flex items-center min-h-[44px] min-w-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
          >
            <DigitoraLogo sizeClass="h-10 w-10" />
          </Link>

          <button
            ref={closeBtnRef}
            type="button"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => closeMenu(true)}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center border border-charcoal bg-cream text-charcoal transition-colors hover:border-crimson hover:bg-crimson hover:text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Clean Vertical Navigation Stack */}
        <nav
          aria-label="Mobile navigation"
          className="flex-1 flex flex-col justify-center px-5 py-6 sm:px-8"
        >
          <div className="border-t border-charcoal/25">
            {siteConfig.navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => closeMenu(false)}
                  className={`flex items-center justify-between min-h-[56px] border-b border-charcoal/25 py-3 font-display text-3xl sm:text-4xl uppercase tracking-tight transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                    isActive
                      ? "text-crimson"
                      : "text-charcoal hover:text-crimson"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 bg-crimson shrink-0"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Bottom Action & Official Contact */}
        <div className="shrink-0 border-t border-charcoal/20 bg-cream px-5 py-6 sm:px-8 space-y-4">
          <Link
            href="/contact"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => closeMenu(false)}
            className="flex w-full min-h-[48px] items-center justify-center border border-crimson bg-crimson px-6 py-3.5 text-base font-medium text-cream transition-colors hover:bg-burgundy hover:border-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
          >
            Start a Project
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-charcoal/80">
            <a
              href={siteConfig.emailHref}
              tabIndex={mobileOpen ? 0 : -1}
              className="hover:text-crimson transition-colors"
            >
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.phoneHref}
              tabIndex={mobileOpen ? 0 : -1}
              className="hover:text-crimson transition-colors"
            >
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
