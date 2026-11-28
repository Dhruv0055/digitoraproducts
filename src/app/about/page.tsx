import type { Metadata } from "next";
import Link from "next/link";
import { AboutStudioSection } from "@/components/sections/AboutStudioSection";
import { TechnologySection } from "@/components/sections/TechnologySection";

export const metadata: Metadata = {
  title: "About",
  description:
    "DIGITORA is an independent digital agency offering website development, design, AI automation and custom software solutions.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <AboutStudioSection />
      <TechnologySection />

      <section className="bg-crimson text-cream border-b border-charcoal/20">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 sm:py-20 lg:px-12 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight text-cream">
              HAVE A PROJECT IN MIND?
            </h2>
            <p className="mt-2 text-base text-cream/90">
              Tell us what you need. We&apos;d love to discuss your project.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex w-fit items-center border border-cream bg-cream px-7 py-3.5 text-sm font-medium text-crimson transition-colors hover:bg-burgundy hover:text-cream hover:border-burgundy"
          >
            Start a Project
          </Link>
        </div>
      </section>
    </>
  );
}
