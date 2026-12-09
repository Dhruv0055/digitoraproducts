import type { Metadata } from "next";
import { Mail, MessageSquare, Phone } from "lucide-react";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { ScrollAmbientLight } from "@/components/motion/ScrollAmbientLight";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { siteConfig } from "@/config/site";
import { INQUIRY_SERVICE_OPTIONS } from "@/lib/inquirySchema";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Start a project with DIGITORA. Share your goals for AI automation, n8n workflows, web development, UI/UX design, SEO, or custom software.",
  alternates: { canonical: "/contact" },
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service } = await searchParams;
  const matchedService = service
    ? INQUIRY_SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === service.toLowerCase()
      )
    : undefined;

  return (
    <div className="relative min-h-screen bg-obsidian text-studio-text overflow-hidden">
      <ScrollAmbientLight />

      <section className="relative z-10 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Studio Info Column */}
            <ScrollReveal
              variant="fade-right"
              className="lg:col-span-5 space-y-8"
            >
              <div className="space-y-4">
                <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-mint">
                  <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_10px_#98f99f]" />
                  Start a Project
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.04]">
                  Let&apos;s build your{" "}
                  <span className="text-mint">next system.</span>
                </h1>
                <p className="text-base sm:text-lg text-studio-muted leading-relaxed">
                  Whether you need a high-converting website, custom n8n
                  automation nodes, or an AI assistant, share your scope and
                  we&apos;ll reply with a clear roadmap.
                </p>
              </div>

              <div className="space-y-3 rounded-2xl border border-studio-line bg-surface/75 p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-studio-muted mb-3">
                  Direct Channels
                </p>

                <a
                  href={siteConfig.emailHref}
                  className="flex items-center gap-3 rounded-xl border border-studio-line/70 bg-obsidian/60 p-3.5 text-sm text-studio-text transition-colors hover:border-mint/50 hover:text-mint"
                >
                  <Mail className="h-4 w-4 text-mint shrink-0" />
                  <span>{siteConfig.email}</span>
                </a>

                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-3 rounded-xl border border-studio-line/70 bg-obsidian/60 p-3.5 text-sm text-studio-text transition-colors hover:border-mint/50 hover:text-mint"
                >
                  <Phone className="h-4 w-4 text-mint shrink-0" />
                  <span>{siteConfig.phone}</span>
                </a>

                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-mint/30 bg-mint/10 p-3.5 text-sm font-medium text-mint transition-colors hover:bg-mint hover:text-obsidian"
                >
                  <MessageSquare className="h-4 w-4 shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Right Redesigned Form Column */}
            <ScrollReveal variant="fade-left" delay={0.1} className="lg:col-span-7">
              <InquiryForm
                defaultServices={matchedService ? [matchedService] : []}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
