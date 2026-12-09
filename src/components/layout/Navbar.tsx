"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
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
      <header className="fixed inset-x-0 top-0 z-50 border-b border-studio-line/60 bg-obsidian/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 md:h-20 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
          <Link
            href="/"
            aria-label="DIGITORA Home"
            className="inline-flex items-center gap-2.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-offwhite"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#d1ffca] to-[#6ce882] shadow-[0_0_16px_rgba(152,249,159,0.28)]">
              <span className="h-4 w-4 rounded-r-full border-[2.5px] border-[#132819]" />
            </span>
            <span>DIGITORA</span>
          </Link>

          {/* Studio Pill Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-xl border border-white/[0.07] bg-white/[0.02] p-1"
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
                  className={`rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-all ${
                    isActive
                      ? "bg-mint/15 text-mint"
                      : "text-studio-muted hover:bg-white/[0.04] hover:text-studio-text"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/work"
              className="hidden xl:inline-flex items-center justify-center rounded-xl border border-studio-line bg-surface/70 px-4 py-2 text-xs font-medium text-studio-text transition-colors hover:border-mint/40 hover:text-mint"
            >
              View work
            </Link>

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2.5 rounded-xl bg-[#eef3e9] p-1 pl-3.5 text-xs sm:text-sm font-semibold text-[#131d15] shadow-[0_2px_10px_rgba(171,255,172,0.12)] transition-all hover:bg-white"
            >
              <span>Start a project</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#a5ffa9] to-[#6ae783] text-[#15351e]">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>

            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-studio-line bg-surface text-studio-text lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Viewport Mobile Overlay */}
      <div
        ref={overlayRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col justify-between bg-obsidian text-studio-text lg:hidden overflow-y-auto transition-all duration-200 ease-out ${
          mobileOpen
            ? "opacity-100 translate-y-0 pointer-events-auto visible"
            : "opacity-0 -translate-y-2 pointer-events-none invisible"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-studio-line px-4 sm:px-8">
          <Link
            href="/"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => closeMenu(false)}
            className="inline-flex items-center gap-2.5 font-display text-xl font-bold text-offwhite"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#d1ffca] to-[#6ce882]">
              <span className="h-4 w-4 rounded-r-full border-[2.5px] border-[#132819]" />
            </span>
            <span>DIGITORA</span>
          </Link>

          <button
            ref={closeBtnRef}
            type="button"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => closeMenu(true)}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-studio-line bg-surface text-studio-text"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="flex-1 flex flex-col justify-center px-5 py-6 sm:px-8"
        >
          <div className="border-t border-studio-line">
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
                  className={`flex items-center justify-between min-h-[56px] border-b border-studio-line py-3 font-display text-2xl sm:text-3xl font-semibold tracking-tight transition-colors ${
                    isActive
                      ? "text-mint"
                      : "text-studio-text hover:text-mint"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full bg-mint shrink-0"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="shrink-0 border-t border-studio-line bg-surface/60 px-5 py-6 sm:px-8 space-y-4">
          <Link
            href="/contact"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => closeMenu(false)}
            className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl bg-mint px-6 py-3.5 text-base font-semibold text-obsidian"
          >
            <span>Start a Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-studio-muted">
            <a href={siteConfig.emailHref} className="hover:text-mint">
              {siteConfig.email}
            </a>
            <a href={siteConfig.phoneHref} className="hover:text-mint">
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
