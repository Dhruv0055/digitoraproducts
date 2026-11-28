"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/config/projects";
import { ProjectPosterCard } from "@/components/work/ProjectPosterCard";

gsap.registerPlugin(ScrollTrigger);

const EDITORIAL_SPANS = [
  { span: "lg:col-span-7", isWide: true },
  { span: "lg:col-span-5 lg:mt-14", isWide: false },
  { span: "lg:col-span-5 lg:mt-12", isWide: false },
  { span: "lg:col-span-7", isWide: true },
  { span: "lg:col-span-10 lg:col-start-2 lg:mt-4", isWide: true },
];

export function SelectedWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const featuredProjects = projects.filter((p) => p.featured);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const items = gsap.utils.toArray<HTMLElement>(".work-project-item");
          items.forEach((item, index) => {
            const text = item.querySelector(".work-text-reveal");
            if (text) {
              gsap.from(text, {
                y: 16,
                opacity: 0,
                duration: 0.5,
                delay: (index % 2) * 0.08,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: item,
                  start: "top 85%",
                  once: true,
                },
              });
            }
          });
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="bg-cream text-charcoal border-b border-charcoal/20"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-charcoal/25 pb-8 mb-10 sm:mb-14 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-[clamp(2.25rem,7vw,6.75rem)] leading-[0.9] tracking-[-0.02em] uppercase text-charcoal">
              SELECTED <span className="text-crimson">WORK</span>
            </h2>
            <p className="mt-3 max-w-xl text-[15px] sm:text-base text-charcoal/80">
              A selection of websites, digital experiences, and custom systems
              built around real business needs.
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex w-fit min-h-[44px] items-center border-b border-charcoal pb-1 text-sm font-medium text-charcoal hover:border-crimson hover:text-crimson transition-colors"
          >
            View all work ↗
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-16">
          {featuredProjects.map((project, idx) => {
            const layout =
              EDITORIAL_SPANS[idx] || {
                span: idx % 2 === 0 ? "lg:col-span-6" : "lg:col-span-6 lg:mt-10",
                isWide: false,
              };

            return (
              <ProjectPosterCard
                key={project.id}
                project={project}
                priority={idx < 2}
                isWide={layout.isWide}
                className={layout.span}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
