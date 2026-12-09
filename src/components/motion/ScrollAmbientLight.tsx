"use client";

import React, { useEffect, useRef } from "react";

export function ScrollAmbientLight() {
  const primaryRef = useRef<HTMLDivElement>(null);
  const secondaryRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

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

      const xShift = Math.sin(currentProgress * Math.PI * 2.2) * 28;
      const yShift = currentProgress * 46;
      const xShift2 = Math.cos(currentProgress * Math.PI * 1.8) * -24;
      const beamRotate = -12 + currentProgress * 28;

      if (primaryRef.current) {
        primaryRef.current.style.transform = `translate3d(${xShift}vw, ${yShift}vh, 0) scale(${
          1 + Math.sin(currentProgress * Math.PI) * 0.18
        })`;
      }
      if (secondaryRef.current) {
        secondaryRef.current.style.transform = `translate3d(${xShift2}vw, ${
          -yShift * 0.55
        }vh, 0)`;
      }
      if (beamRef.current) {
        beamRef.current.style.transform = `translate3d(${
          xShift * 0.45
        }vw, 0, 0) rotate(${beamRotate}deg)`;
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
      {/* Primary scroll-reactive mint spotlight */}
      <div
        ref={primaryRef}
        className="absolute -top-[18vh] left-1/2 -ml-[38vw] h-[72vh] w-[76vw] rounded-full opacity-55 blur-[110px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(152, 249, 159, 0.22) 0%, rgba(93, 138, 82, 0.12) 38%, transparent 72%)",
        }}
      />

      {/* Secondary counter-orbiting sage/emerald glow */}
      <div
        ref={secondaryRef}
        className="absolute top-[42vh] right-[-10vw] h-[55vh] w-[55vw] rounded-full opacity-45 blur-[120px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(162, 249, 176, 0.14) 0%, rgba(41, 75, 53, 0.16) 45%, transparent 75%)",
        }}
      />

      {/* Diagonal volumetric studio beam */}
      <div
        ref={beamRef}
        className="absolute -top-[25vh] left-[10vw] h-[140vh] w-[80vw] opacity-35 blur-[55px] will-change-transform"
        style={{
          background:
            "linear-gradient(112deg, transparent 36%, rgba(152, 249, 159, 0.08) 46%, transparent 56%, rgba(214, 241, 216, 0.05) 64%, transparent 72%)",
        }}
      />
    </div>
  );
}
