import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectItem } from "@/config/projects";
import { InvoiceWorkflowPreview } from "@/components/work/InvoiceWorkflowPreview";

interface ProjectPosterCardProps {
  project: ProjectItem;
  priority?: boolean;
  isWide?: boolean;
  className?: string;
}

function QrCafeInlinePreview() {
  return (
    <div className="w-full aspect-video bg-[#131110] text-cream p-4 sm:p-6 flex flex-col justify-between select-none overflow-hidden">
      <div className="flex items-center justify-between border-b border-cream/15 pb-2.5">
        <span className="font-sans text-xs sm:text-sm font-medium text-cream">
          Smart Cafe Suite
        </span>
        <span className="border border-amber-400/40 px-2 py-0.5 font-mono text-[10px] text-amber-300">
          Architecture Preview
        </span>
      </div>

      <div className="my-auto py-3 space-y-2.5">
        <p className="font-sans text-sm sm:text-base font-semibold leading-snug text-cream">
          Contactless Table QR Ordering &amp;{" "}
          <span className="text-amber-300">Kitchen Display System</span>
        </p>
        <div className="flex items-center justify-between border border-cream/15 bg-black/30 px-3 py-2">
          <span className="font-mono text-[10px] text-cream/85">
            Table #04 → WebSockets Sync → Kitchen Display
          </span>
          <span className="bg-amber-400 px-2 py-0.5 font-mono text-[9px] font-semibold text-black">
            KOT
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-cream/15 pt-2 font-mono text-[10px] text-cream/65">
        <span>QR Dining System</span>
        <span>Concept Architecture</span>
      </div>
    </div>
  );
}

export function ProjectPosterCard({
  project,
  priority = false,
  isWide = false,
  className = "",
}: ProjectPosterCardProps) {
  const isArchitecture = project.status === "Architecture Preview";
  const isInvoice = project.slug === "ai-invoice-processing-lab";
  const isN8n = project.kind === "n8n";

  return (
    <article className={`work-project-item flex flex-col ${className}`}>
      {/* Clean Browser-Framed Screenshot Preview (zero text duplication) */}
      <Link
        href={project.caseStudyUrl}
        className="group relative block rounded-lg overflow-hidden bg-obsidian focus:outline-none focus-visible:ring-2 focus-visible:ring-mint"
      >
        <div className="flex items-center justify-between bg-charcoal px-3 py-2 border-b border-cream/10">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-crimson" />
            <span className="h-2.5 w-2.5 rounded-full bg-rose" />
            <span className="h-2.5 w-2.5 rounded-full bg-cream/60" />
          </div>
          <span className="mx-auto truncate max-w-[75%] font-mono text-[10px] text-cream/75">
            {project.browserLabel}
          </span>
          <span className="w-6" aria-hidden="true" />
        </div>

        <div className="work-image-mask relative w-full aspect-video bg-offwhite overflow-hidden">
          {isInvoice ? (
            <InvoiceWorkflowPreview />
          ) : project.image && !isArchitecture ? (
            <Image
              src={project.image}
              alt={`${project.title} — ${project.category} website preview`}
              width={project.imageWidth}
              height={project.imageHeight}
              quality={95}
              sizes={
                isWide
                  ? "(max-width: 768px) 100vw, (max-width: 1280px) 75vw, 960px"
                  : "(max-width: 768px) 100vw, (max-width: 1280px) 45vw, 600px"
              }
              priority={priority}
              loading={priority ? "eager" : "lazy"}
              className="h-full w-full object-cover object-top transition-transform duration-300 ease-out md:group-hover:scale-[1.02]"
            />
          ) : (
            <QrCafeInlinePreview />
          )}
        </div>
      </Link>

      {/* Essential Project Information Only */}
      <div className="work-text-reveal mt-4 space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-[1.55rem] sm:text-3xl lg:text-4xl tracking-tight text-studio-text leading-tight">
            <Link
              href={project.caseStudyUrl}
              className="hover:text-mint transition-colors"
            >
              {project.title}
            </Link>
          </h3>
          {isN8n && (
            <span className="shrink-0 border border-crimson/30 px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-crimson">
              n8n workflow
            </span>
          )}
        </div>

        <div className="border-t border-mint/30 pt-3 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={project.caseStudyUrl}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-charcoal hover:text-crimson transition-colors"
          >
            <span>{isN8n ? "View Workflow" : "View Project"}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-crimson hover:text-burgundy transition-colors"
            >
              <span>Visit Website</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={`${project.caseStudyUrl}#architecture`}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-burgundy hover:text-crimson transition-colors"
            >
              <span>View Architecture</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
