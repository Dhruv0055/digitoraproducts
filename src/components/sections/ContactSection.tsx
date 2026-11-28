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
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="border-b border-cream/30 pb-8 mb-10 sm:mb-12">
          <h2 className="font-display text-[clamp(2.5rem,8vw,7.5rem)] leading-[0.88] tracking-[-0.02em] uppercase text-cream">
            HAVE A PROJECT <span className="text-burgundy block">IN MIND?</span>
          </h2>
          <p className="mt-4 max-w-xl text-[15px] sm:text-lg text-cream/90">
            Tell us what you need. We&apos;d love to discuss your project.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-cream/80">
              Direct Contact
            </p>

            <div className="space-y-1 text-[15px]">
              <a
                href={siteConfig.emailHref}
                className="flex min-h-[44px] items-center justify-between border-b border-cream/30 py-2.5 text-cream hover:text-burgundy transition-colors"
              >
                <span>{siteConfig.email}</span>
                <span>↗</span>
              </a>

              <a
                href={siteConfig.phoneHref}
                className="flex min-h-[44px] items-center justify-between border-b border-cream/30 py-2.5 text-cream hover:text-burgundy transition-colors"
              >
                <span>{siteConfig.phone}</span>
                <span>↗</span>
              </a>

              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-between border-b border-cream/30 py-2.5 text-cream hover:text-burgundy transition-colors"
              >
                <span>WhatsApp</span>
                <span>↗</span>
              </a>

              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-between border-b border-cream/30 py-2.5 text-cream hover:text-burgundy transition-colors"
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
