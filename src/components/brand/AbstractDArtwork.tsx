"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

interface AbstractDArtworkProps {
  variant?: "hero" | "poster";
}

export function AbstractDArtwork({ variant = "hero" }: AbstractDArtworkProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".logo-system-frame", {
          opacity: 0,
          y: 12,
          duration: 0.7,
          ease: "power3.out",
        });

        gsap.from(".logo-system-thread", {
          strokeDashoffset: 260,
          duration: 1.1,
          delay: 0.15,
          ease: "power2.out",
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className={`relative w-full border border-charcoal/20 bg-cream ${
        variant === "hero" ? "p-4 sm:p-6" : "p-6 sm:p-8"
      }`}
    >
      <div className="logo-system-frame relative flex items-center justify-center border border-dashed border-charcoal/20 swiss-grid-bg py-8 px-6 sm:py-12 sm:px-10 overflow-hidden">
        <span
          aria-hidden="true"
          className="absolute top-2 left-2.5 font-mono text-[10px] text-crimson/75 select-none"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="absolute top-2 right-2.5 font-mono text-[10px] text-crimson/75 select-none"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-2.5 font-mono text-[10px] text-crimson/75 select-none"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-2 right-2.5 font-mono text-[10px] text-crimson/75 select-none"
        >
          +
        </span>

        <svg
          viewBox="0 0 400 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M 16 284 C 86 284, 96 236, 134 214"
            stroke="#5A0A14"
            strokeWidth="1.25"
            strokeDasharray="5 4"
            strokeDashoffset="0"
            className="logo-system-thread"
            opacity="0.45"
          />
          <path
            d="M 266 106 C 304 84, 314 36, 384 36"
            stroke="#C8102E"
            strokeWidth="1.25"
            strokeDasharray="5 4"
            strokeDashoffset="0"
            className="logo-system-thread"
            opacity="0.45"
          />
        </svg>

        <div
          className={`relative z-10 flex items-center justify-center ${
            variant === "hero"
              ? "w-56 h-56 sm:w-64 sm:h-64"
              : "w-64 h-64 sm:w-72 sm:h-72"
          }`}
        >
          <Image
            src="/images/brand/digitora-logo.png"
            alt="DIGITORA — Stitched D Brand Logo"
            width={1024}
            height={1024}
            quality={100}
            priority={variant === "hero"}
            className="h-full w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
