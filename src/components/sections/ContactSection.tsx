import React from "react";
import { siteConfig } from "@/config/site";
import { InquiryForm } from "@/components/forms/InquiryForm";

interface ContactSectionProps {
  defaultServices?: string[];
}

export function ContactSection({ defaultServices = [] }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative bg-crimson text-cream border-b border-charcoal/20"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="border-b border-cream/30 pb-10 mb-14">
          <h2 className="font-display text-[clamp(3.75rem,9.5vw,8.75rem)] leading-[0.86] tracking-[-0.02em] uppercase text-cream">
            HAVE A PROJECT <span className="text-burgundy block">IN MIND?</span>
          </h2>
          <p className="mt-5 max-w-xl text-base sm:text-lg text-cream/90">
            Tell us what you need. We&apos;d love to discuss your project.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-cream/75">
              Direct Contact
            </p>

            <div className="space-y-4 text-sm">
              <a
                href={siteConfig.emailHref}
                className="flex items-center justify-between border-b border-cream/30 pb-3 text-cream hover:text-burgundy transition-colors"
              >
                <span>{siteConfig.email}</span>
                <span>↗</span>
              </a>

              <a
                href={siteConfig.phoneHref}
                className="flex items-center justify-between border-b border-cream/30 pb-3 text-cream hover:text-burgundy transition-colors"
              >
                <span>{siteConfig.phone}</span>
                <span>↗</span>
              </a>

              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-b border-cream/30 pb-3 text-cream hover:text-burgundy transition-colors"
              >
                <span>WhatsApp</span>
                <span>↗</span>
              </a>

              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-b border-cream/30 pb-3 text-cream hover:text-burgundy transition-colors"
              >
                <span>Instagram: {siteConfig.social.instagramHandle}</span>
                <span>↗</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <InquiryForm defaultServices={defaultServices} />
          </div>
        </div>
      </div>
    </section>
  );
}
