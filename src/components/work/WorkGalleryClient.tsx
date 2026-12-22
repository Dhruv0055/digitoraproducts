"use client";

import React, { useState } from "react";
import { projects, type ProjectKind } from "@/config/projects";
import { ProjectPosterCard } from "@/components/work/ProjectPosterCard";

const sections = [
  { kind: "website", label: "Websites", title: "Website Projects", id: "website-projects" },
  { kind: "n8n", label: "n8n Workflows", title: "n8n Workflow Projects", id: "n8n-workflows" },
  { kind: "software", label: "Custom Software", title: "Custom Software", id: "custom-software" },
] as const;

type GalleryFilter = "all" | ProjectKind;

export function WorkGalleryClient() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("all");
  const filters = [
    { kind: "all", label: "All Projects" },
    ...sections,
  ] as const;
  const visibleSections = sections.filter((section) =>
    activeFilter === "all" || activeFilter === section.kind
  );

  return (
    <section className="bg-cream text-charcoal border-b border-charcoal/20">
      <div className="mx-auto max-w-[1440px] px-4 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28 lg:px-12">
        <div className="border-b border-charcoal/25 pb-8 mb-10 sm:mb-14 space-y-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-[clamp(2.35rem,11vw,3.75rem)] sm:text-[clamp(3.75rem,9vw,8.5rem)] leading-[0.88] tracking-[-0.02em] uppercase">
                <span className="block text-charcoal">SELECTED</span>
                <span className="block text-crimson">WORK</span>
              </h1>
            </div>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-charcoal/80">
              Explore our websites, independent n8n workflow projects, and custom software.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-dashed border-charcoal/25 pt-5 sm:gap-x-8"
            role="group"
            aria-label="Filter projects by type"
          >
            {filters.map((filter) => {
              const isSelected = activeFilter === filter.kind;
              return (
                <button
                  key={filter.kind}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filter.kind)}
                  className={`relative min-h-[44px] inline-flex items-center pb-1 font-mono text-xs uppercase tracking-[0.13em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                    isSelected
                      ? "text-crimson border-b-2 border-crimson font-medium"
                      : "text-charcoal/65 hover:text-charcoal border-b-2 border-transparent"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-14 sm:space-y-20">
          {visibleSections.map((section) => {
            const sectionProjects = projects.filter((project) => project.kind === section.kind);
            if (!sectionProjects.length) return null;

            return (
              <section
                key={section.kind}
                id={section.id}
                aria-labelledby={section.id + "-title"}
                className="scroll-mt-28 border-b border-charcoal/20 pb-12 sm:pb-16 last:border-b-0 last:pb-0"
              >
                <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-dashed border-charcoal/25 pb-4 sm:mb-8">
                  <h2
                    id={section.id + "-title"}
                    className="font-display text-[clamp(1.8rem,5vw,3.3rem)] leading-[1] tracking-tight text-charcoal uppercase"
                  >
                    {section.title}
                  </h2>
                  <span className="font-mono text-xs uppercase tracking-[0.13em] text-charcoal/55">
                    {sectionProjects.length} {sectionProjects.length === 1 ? "project" : "projects"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:gap-x-10 lg:gap-y-14">
                  {sectionProjects.map((project, idx) => (
                    <ProjectPosterCard
                      key={project.id}
                      project={project}
                      priority={(activeFilter !== "all" || section.kind === "website") && idx < 2}
                      isWide={false}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
