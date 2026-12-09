"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

interface ContactSectionProps {
  defaultServices?: string[];
}

export function ContactSection({ defaultServices = [] }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative z-10 py-20 sm:py-28 bg-gradient-to-b from-transparent to-[#0b0e0d]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <ScrollReveal variant="fade-right" className="lg:col-span-5 space-y-5">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-mint">
              <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_10px_#98f99f]" />
              Start a Project
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-studio-text leading-[1.05]">
              Ready to automate &amp;{" "}
              <span className="text-mint">launch faster?</span>
            </h2>
            <p className="text-base text-studio-muted leading-relaxed">
              Tell us about your website, custom software, or n8n automation
              goals. We&apos;ll respond with a clear scope and timeline.
            </p>
            <div className="pt-2">
              <Link
                href="/review"
                className="inline-flex items-center gap-2 text-sm font-medium text-mint hover:underline underline-offset-4"
              >
                <span>Or request a free website review</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fade-left" delay={0.1} className="lg:col-span-7">
            <InquiryForm defaultServices={defaultServices} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
