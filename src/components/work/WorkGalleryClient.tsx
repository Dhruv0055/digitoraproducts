"use client";

import React, { useState } from "react";
import {
  projects,
  workFilterCategories,
  WorkFilterCategory,
} from "@/config/projects";
import { ProjectPosterCard } from "@/components/work/ProjectPosterCard";

const EDITORIAL_SPANS = [
  { span: "lg:col-span-7", isWide: true },
  { span: "lg:col-span-5 lg:mt-16", isWide: false },
  { span: "lg:col-span-5 lg:mt-14", isWide: false },
  { span: "lg:col-span-7", isWide: true },
  { span: "lg:col-span-10 lg:col-start-2 lg:mt-6", isWide: true },
];

export function WorkGalleryClient() {
  const [activeFilter, setActiveFilter] =
    useState<WorkFilterCategory>("All Projects");

  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((p) => p.filterCategories.includes(activeFilter));

  return (
    <section className="bg-cream text-charcoal border-b border-charcoal/20">
      <div className="mx-auto max-w-[1440px] px-4 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28 lg:px-12">
        <div className="border-b border-charcoal/25 pb-10 mb-14 space-y-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-[clamp(2.35rem,11vw,3.75rem)] sm:text-[clamp(3.75rem,9vw,8.5rem)] leading-[0.88] tracking-[-0.02em] uppercase">
                <span className="block text-charcoal">SELECTED</span>
                <span className="block text-crimson">WORK</span>
              </h1>
            </div>

            <p className="max-w-md text-sm sm:text-base leading-relaxed text-charcoal/80">
              A selection of websites, digital experiences, and custom systems
              built around real business needs.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-dashed border-charcoal/25 pt-6"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {workFilterCategories.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className={`relative min-h-[44px] sm:min-h-0 inline-flex items-center pb-1 font-mono text-xs uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                    isSelected
                      ? "text-crimson border-b-2 border-crimson font-medium"
                      : "text-charcoal/65 hover:text-charcoal border-b-2 border-transparent"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-20">
          {filteredProjects.map((project, idx) => {
            const layout =
              filteredProjects.length === 1
                ? { span: "lg:col-span-10", isWide: true }
                : EDITORIAL_SPANS[idx] || {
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
