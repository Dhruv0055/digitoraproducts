"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type RevealVariant =
  | "fade-up"
  | "fade-left"
  | "fade-right"
  | "scale-in"
  | "blur-in";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  staggerSelector?: string;
  yOffset?: number;
}

export function ScrollReveal({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
  duration = 0.72,
  staggerSelector,
  yOffset = 28,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const isMobile = window.innerWidth < 768;

    const fromVars: gsap.TweenVars = {
      opacity: 0,
      duration: isMobile ? Math.min(duration, 0.45) : duration,
      delay: isMobile ? 0 : delay,
      ease: "power3.out",
      clearProps: "transform,opacity,filter",
    };

    if (variant === "fade-up") {
      fromVars.y = isMobile ? Math.min(yOffset, 16) : yOffset;
    } else if (variant === "fade-left") {
      fromVars.x = isMobile ? -16 : -32;
    } else if (variant === "fade-right") {
      fromVars.x = isMobile ? 16 : 32;
    } else if (variant === "scale-in") {
      fromVars.scale = isMobile ? 0.97 : 0.94;
      fromVars.y = isMobile ? 10 : 16;
    } else if (variant === "blur-in") {
      fromVars.y = isMobile ? 12 : 20;
      if (!isMobile) {
        fromVars.filter = "blur(8px)";
      }
    }

    const ctx = gsap.context(() => {
      if (staggerSelector) {
        const targets = el.querySelectorAll(staggerSelector);
        if (targets.length > 0) {
          gsap.from(targets, {
            ...fromVars,
            stagger: 0.08,
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
          return;
        }
      }

      gsap.from(el, {
        ...fromVars,
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [variant, delay, duration, staggerSelector, yOffset]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface ScrollParallaxProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

export function ScrollParallax({
  children,
  className = "",
  speed = -30,
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: speed,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
