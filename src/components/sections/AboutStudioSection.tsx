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
    <section className="relative z-10 border-b border-studio-line/70 py-20 sm:py-28">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8 lg:px-12">
        {/* Studio Approach Chapter */}
        <ScrollReveal
          variant="fade-up"
          className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center mb-20"
        >
          <div className="md:col-span-6 relative py-8 text-center md:text-left">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-studio-text leading-[1.03]">
              Your business.
              <br />
              <span className="text-mint">Our studio.</span>
            </h2>
          </div>
          <div className="md:col-span-6 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
              Studio Philosophy
            </span>
            <p className="text-lg sm:text-2xl text-studio-text/90 leading-snug tracking-tight">
              We design the website your customers see and engineer the n8n
              follow-up system your team relies on behind it.
            </p>
          </div>
        </ScrollReveal>

        {/* Studio Index Grid */}
        <ScrollReveal
          variant="scale-in"
          className="rounded-2xl border border-studio-line bg-surface/60 overflow-hidden"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-studio-line">
            <Link
              href="/work"
              className="group flex flex-col justify-between p-6 min-h-[140px] transition-colors hover:bg-mint/[0.05]"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-4xl font-bold text-studio-text">
                  {String(projects.length).padStart(2, "0")}
                </span>
                <ArrowUpRight className="h-5 w-5 text-mint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <span className="text-sm text-studio-muted">
                Portfolio projects
              </span>
            </Link>

            <Link
              href="/n8n-nodes"
              className="group flex flex-col justify-between p-6 min-h-[140px] transition-colors hover:bg-mint/[0.05]"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-4xl font-bold text-studio-text">
                  {String(customDigitoraNodes.length).padStart(2, "0")}
                </span>
                <ArrowUpRight className="h-5 w-5 text-mint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <span className="text-sm text-studio-muted">
                Custom n8n nodes
              </span>
            </Link>

            <Link
              href="/review"
              className="group flex flex-col justify-between p-6 min-h-[140px] transition-colors hover:bg-mint/[0.05]"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-4xl font-bold text-studio-text">
                  03
                </span>
                <ArrowUpRight className="h-5 w-5 text-mint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <span className="text-sm text-studio-muted">
                Checks in a free review
              </span>
            </Link>

            <Link
              href="/services"
              className="group flex flex-col justify-between p-6 min-h-[140px] transition-colors hover:bg-mint/[0.05]"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-4xl font-bold text-studio-text">
                  {String(serviceCategories.length).padStart(2, "0")}
                </span>
                <ArrowUpRight className="h-5 w-5 text-mint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <span className="text-sm text-studio-muted">Studio services</span>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
