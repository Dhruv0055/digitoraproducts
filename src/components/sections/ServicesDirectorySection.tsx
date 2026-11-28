"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { serviceCategories } from "@/config/services";

export function ServicesDirectorySection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="services" className="bg-cream text-charcoal border-b border-charcoal/20">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end mb-12">
          <div>
            <h2 className="font-display text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.88] tracking-[-0.02em] uppercase text-charcoal">
              OUR <span className="text-crimson">SERVICES</span>
            </h2>
            <p className="mt-4 max-w-xl text-base text-charcoal/80">
              Practical design, web development, and automation services built
              around real business requirements.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex w-fit items-center gap-1.5 border-b border-charcoal pb-1 text-sm font-medium text-charcoal hover:border-crimson hover:text-crimson transition-colors"
          >
            <span>View all services</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="border-t border-charcoal">
          {serviceCategories.map((service, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={service.slug}
                className={`border-b border-charcoal transition-colors duration-300 ${
                  isOpen
                    ? "bg-crimson text-cream"
                    : "bg-cream text-charcoal hover:bg-offwhite"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${service.slug}`}
                  className="flex w-full items-center justify-between gap-4 py-6 sm:py-7 px-3 sm:px-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
                    <span
                      className={`font-mono text-xs ${
                        isOpen ? "text-cream/85" : "text-crimson"
                      }`}
                    >
                      {service.number}
                    </span>
                    <h3 className="font-display text-3xl sm:text-5xl uppercase tracking-[-0.01em] leading-none">
                      {service.title}
                    </h3>
                  </div>

                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center border transition-transform duration-300 ${
                      isOpen
                        ? "border-cream text-cream rotate-180"
                        : "border-charcoal/40 text-charcoal"
                    }`}
                    aria-hidden="true"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`service-panel-${service.slug}`}
                    className="grid grid-cols-1 gap-8 border-t border-dashed border-cream/35 px-3 pb-8 pt-6 sm:px-6 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-7 lg:pl-12 space-y-5">
                      <p className="text-base sm:text-lg leading-relaxed text-cream/95">
                        {service.shortDescription}
                      </p>
                      <div className="flex flex-wrap gap-3 pt-1">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-1.5 border border-cream bg-cream px-5 py-2.5 text-xs font-medium text-crimson transition-colors hover:bg-burgundy hover:text-cream hover:border-burgundy"
                        >
                          <span>View Service Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <Link
                          href={`/contact?service=${encodeURIComponent(service.title)}`}
                          className="inline-flex items-center gap-1.5 border border-cream/60 px-5 py-2.5 text-xs font-medium text-cream transition-colors hover:bg-cream hover:text-crimson"
                        >
                          <span>Inquire Now</span>
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-5 border-t border-dashed border-cream/30 pt-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                        {service.subServices.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-cream/95"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-cream"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
