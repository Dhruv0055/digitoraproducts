import React from "react";
import { siteConfig } from "@/config/site";

export function TechnologySection() {
  return (
    <section className="bg-cream text-charcoal border-b border-charcoal/20">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end mb-12">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(3.25rem,7vw,6.25rem)] leading-[0.88] tracking-[-0.02em] uppercase text-charcoal">
              TECHNOLOGIES WE <span className="text-crimson">USE</span>
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-charcoal/75">
              We select reliable frameworks, databases, and automation tools
              suited to each project.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-charcoal/25">
          {siteConfig.technologies.map((tech) => (
            <div
              key={tech.name}
              className="border-r border-b border-charcoal/25 bg-cream p-5 transition-colors hover:bg-offwhite"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-charcoal/55 mb-1.5">
                {tech.category}
              </p>
              <p className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-charcoal">
                {tech.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
