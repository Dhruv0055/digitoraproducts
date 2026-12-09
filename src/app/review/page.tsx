import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ScrollAmbientLight } from "@/components/motion/ScrollAmbientLight";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export const metadata: Metadata = {
  title: "Free Website Review",
  description:
    "Get a focused review of the path from your homepage to your first customer conversation.",
  alternates: { canonical: "/review" },
};

const reviewChecks = [
  {
    num: "01",
    title: "Mobile usability & speed",
    detail: "Can customers navigate, read, and tap actions effortlessly on a phone?",
  },
  {
    num: "02",
    title: "Enquiry friction audit",
    detail: "How many steps does it take for a visitor to book, message, or enquire?",
  },
  {
    num: "03",
    title: "Priority automation fix",
    detail: "Which single design or n8n follow-up change will lift conversions first?",
  },
];

export default function ReviewPage() {
  return (
    <div className="relative min-h-screen bg-obsidian text-studio-text overflow-hidden">
      <ScrollAmbientLight />

      <section className="relative z-10 py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <ScrollReveal variant="fade-right" className="lg:col-span-6 space-y-5">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-mint">
                <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_10px_#98f99f]" />
                Free Website Review
              </p>
              <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.04]">
                Where do visitors{" "}
                <span className="text-mint">get stuck?</span>
              </h1>
              <p className="text-base sm:text-lg text-studio-muted leading-relaxed">
                Get a focused 3-point audit of the path from your homepage to
                your first customer conversation—plus actionable n8n automation
                recommendations.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact?service=SEO%20Services"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-mint px-6 py-3.5 text-sm font-semibold text-obsidian transition-all hover:bg-mint-bright"
                >
                  <span>Request a Free Review</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal
              variant="fade-left"
              staggerSelector=".check-row"
              className="lg:col-span-6 space-y-4"
            >
              {reviewChecks.map((item) => (
                <div
                  key={item.num}
                  className="check-row rounded-2xl border border-studio-line bg-surface/90 p-6 transition-colors hover:border-mint/45"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-mint/15 font-mono text-xs font-semibold text-mint">
                      {item.num}
                    </span>
                    <div>
                      <h2 className="font-display text-lg font-semibold text-studio-text flex items-center gap-2">
                        <span>{item.title}</span>
                        <CheckCircle2 className="h-4 w-4 text-mint" aria-hidden="true" />
                      </h2>
                      <p className="mt-1.5 text-sm text-studio-muted leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
