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
  { span: "lg:col-span-5 lg:mt-16", isWide: false },
  { span: "lg:col-span-5 lg:mt-14", isWide: false },
  { span: "lg:col-span-7", isWide: true },
  { span: "lg:col-span-10 lg:col-start-2 lg:mt-6", isWide: true },
];

export function SelectedWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const featuredProjects = projects.filter((p) => p.featured);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>(".work-project-item");
        items.forEach((item, index) => {
          const mask = item.querySelector(".work-image-mask");
          const text = item.querySelector(".work-text-reveal");

          if (mask) {
            gsap.from(mask, {
              clipPath: "inset(0 0 8% 0)",
              opacity: 0,
              duration: 0.75,
              delay: (index % 2) * 0.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: item,
                start: "top 84%",
                once: true,
              },
            });
          }

          if (text) {
            gsap.from(text, {
              y: 16,
              opacity: 0,
              duration: 0.55,
              delay: 0.1 + (index % 2) * 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: item,
                start: "top 84%",
                once: true,
              },
            });
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="bg-cream text-charcoal border-b border-charcoal/20"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-charcoal/25 pb-10 mb-14 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.88] tracking-[-0.02em] uppercase text-charcoal">
              SELECTED <span className="text-crimson">WORK</span>
            </h2>
            <p className="mt-4 max-w-xl text-base text-charcoal/80">
              A selection of websites, digital experiences, and custom systems
              built around real business needs.
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex w-fit items-center border-b border-charcoal pb-1 text-sm font-medium text-charcoal hover:border-crimson hover:text-crimson transition-colors"
          >
            View all work ↗
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-20">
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
