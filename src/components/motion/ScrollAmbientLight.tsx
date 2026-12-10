"use client";

import React, { useEffect, useRef } from "react";

export function ScrollAmbientLight() {
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || window.innerWidth < 768) return;

    let currentProgress = 0;
    let targetProgress = 0;
    let rafId = 0;

    const updateTarget = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const tick = () => {
      currentProgress += (targetProgress - currentProgress) * 0.08;
      const xShift = Math.sin(currentProgress * Math.PI * 1.6) * 18;
      const yShift = currentProgress * 38;

      if (lightRef.current) {
        lightRef.current.style.transform = `translate3d(${xShift}vw, ${yShift}vh, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    updateTarget();
    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        ref={lightRef}
        className="absolute -top-[12vh] left-1/2 -ml-[32vw] h-[56vh] w-[64vw] will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(152, 249, 159, 0.09) 0%, transparent 68%)",
        }}
      />
    </div>
  );
}
