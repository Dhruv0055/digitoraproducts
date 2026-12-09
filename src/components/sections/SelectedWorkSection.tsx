"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { projects } from "@/config/projects";

export function SelectedWorkSection() {
  const featured = projects.filter((p) => p.featured).slice(0, 4);

  return (
    <section
      id="work"
      className="relative z-10 border-b border-studio-line/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <ScrollReveal
          variant="fade-up"
          className="text-center max-w-2xl mx-auto mb-14 space-y-3"
        >
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-mint">
            Selected Work
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-studio-text">
            Digital systems shipped for{" "}
            <span className="text-mint">real businesses.</span>
          </h2>
          <p className="text-sm sm:text-base text-studio-muted">
            Websites, custom software, and AI automation pipelines built to
            convert and scale.
          </p>
        </ScrollReveal>

        <ScrollReveal
          variant="fade-up"
          staggerSelector=".work-card"
          className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2"
        >
          {featured.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="work-card group flex flex-col bg-transparent"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-obsidian">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover brightness-90 transition-transform duration-500 group-hover:scale-[1.03] group-hover:brightness-100"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center font-mono text-xs uppercase tracking-widest text-mint/70">
                    {project.subtitle}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 pt-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-studio-text group-hover:text-mint transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-studio-muted line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-studio-line text-mint transition-all group-hover:border-mint group-hover:bg-mint group-hover:text-obsidian">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </ScrollReveal>

        <ScrollReveal variant="fade-up" className="mt-12 text-center">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-mint hover:underline underline-offset-4"
          >
            <span>Explore all {projects.length} projects</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
