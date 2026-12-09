"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { projects } from "@/config/projects";
import { serviceCategories } from "@/config/services";
import { customDigitoraNodes } from "@/config/n8nNodes";

export function AboutStudioSection() {
  return (
    <section className="relative z-10 border-b border-studio-line/70 py-12 sm:py-28">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8 lg:px-12">
        {/* Studio Approach Chapter */}
        <ScrollReveal
          variant="fade-up"
          className="grid grid-cols-1 gap-5 sm:gap-10 md:grid-cols-12 md:items-center mb-10 sm:mb-20"
        >
          <div className="md:col-span-6 relative py-2 sm:py-8 text-left">
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-studio-text leading-[1.05]">
              Your business.
              <br />
              <span className="text-mint">Our studio.</span>
            </h2>
          </div>
          <div className="md:col-span-6 space-y-3">
            <p className="text-base sm:text-2xl text-studio-text/90 leading-snug tracking-tight">
              We design the website your customers see and engineer the n8n
              follow-up system your team relies on behind it.
            </p>
          </div>
        </ScrollReveal>

        {/* Studio Index Grid (2x2 on mobile, 4-col on desktop) */}
        <ScrollReveal variant="fade-up">
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-studio-line">
            <Link
              href="/work"
              className="group flex flex-col justify-between border-r border-b border-studio-line p-4 sm:p-6 min-h-[100px] sm:min-h-[140px] transition-colors hover:bg-mint/[0.05]"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-3xl sm:text-4xl font-bold text-studio-text">
                  {String(projects.length).padStart(2, "0")}
                </span>
                <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 text-mint" />
              </div>
              <span className="text-xs sm:text-sm text-studio-muted">
                Portfolio projects
              </span>
            </Link>

            <Link
              href="/n8n-nodes"
              className="group flex flex-col justify-between border-r border-b border-studio-line p-4 sm:p-6 min-h-[100px] sm:min-h-[140px] transition-colors hover:bg-mint/[0.05]"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-3xl sm:text-4xl font-bold text-studio-text">
                  {String(customDigitoraNodes.length).padStart(2, "0")}
                </span>
                <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 text-mint" />
              </div>
              <span className="text-xs sm:text-sm text-studio-muted">
                Custom n8n nodes
              </span>
            </Link>

            <Link
              href="/review"
              className="group flex flex-col justify-between border-r border-b border-studio-line p-4 sm:p-6 min-h-[100px] sm:min-h-[140px] transition-colors hover:bg-mint/[0.05]"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-3xl sm:text-4xl font-bold text-studio-text">
                  03
                </span>
                <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 text-mint" />
              </div>
              <span className="text-xs sm:text-sm text-studio-muted">
                Checks in a free review
              </span>
            </Link>

            <Link
              href="/services"
              className="group flex flex-col justify-between border-r border-b border-studio-line p-4 sm:p-6 min-h-[100px] sm:min-h-[140px] transition-colors hover:bg-mint/[0.05]"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-3xl sm:text-4xl font-bold text-studio-text">
                  {String(serviceCategories.length).padStart(2, "0")}
                </span>
                <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 text-mint" />
              </div>
              <span className="text-xs sm:text-sm text-studio-muted">
                Studio services
              </span>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
