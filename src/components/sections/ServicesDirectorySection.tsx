"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { serviceCategories } from "@/config/services";

export function ServicesDirectorySection() {
  const [openSlug, setOpenSlug] = useState<string | null>(
    serviceCategories[0]?.slug ?? null
  );

  return (
    <section
      id="services"
      className="relative z-10 border-b border-studio-line/70 bg-obsidian/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <ScrollReveal
          variant="fade-up"
          className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-12"
        >
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-mint mb-3">
              <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_10px_#98f99f]" />
              Our services
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-studio-text">
              What we <span className="text-mint">build.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm sm:text-base text-studio-muted">
            Choose a service to see what&apos;s included and discuss your
            project.
          </p>
        </ScrollReveal>

        <ScrollReveal
          variant="fade-up"
          staggerSelector=".svc-card"
          className="grid grid-cols-1 gap-x-10 md:grid-cols-2"
        >
          {serviceCategories.map((service) => {
            const isOpen = openSlug === service.slug;

            return (
              <div
                key={service.slug}
                className="svc-card border-t border-studio-line"
              >
                <button
                  type="button"
                  onClick={() => setOpenSlug(isOpen ? null : service.slug)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-4 py-5 text-left group"
                >
                  <div>
                    <h3
                      className={`font-display text-xl sm:text-2xl font-semibold tracking-tight transition-colors ${
                        isOpen
                          ? "text-mint"
                          : "text-studio-text group-hover:text-mint"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-studio-muted leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <span
                    className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-mint bg-mint/15 text-mint"
                        : "border-studio-line text-mint"
                    }`}
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-6 space-y-3">
                    <p className="font-mono text-xs text-mint-soft/85">
                      {service.subServices.slice(0, 3).join(" · ")}
                    </p>
                    <div className="flex flex-wrap items-center gap-5 pt-1 text-sm">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1 text-mint hover:underline underline-offset-4"
                      >
                        <span>Service details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        href={`/contact?service=${encodeURIComponent(
                          service.title
                        )}`}
                        className="inline-flex items-center gap-1 text-studio-text hover:text-mint hover:underline underline-offset-4"
                      >
                        <span>Discuss this service</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
