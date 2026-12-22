import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { InvoiceWorkflowPreview } from "@/components/work/InvoiceWorkflowPreview";
import {
  getAdjacentProjects,
  getProjectBySlug,
  projects,
} from "@/config/projects";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | DIGITORA`,
      description: project.description,
      ...(project.image
        ? {
            images: [
              {
                url: project.image,
                width: project.imageWidth,
                height: project.imageHeight,
              },
            ],
          }
        : {}),
    },
    alternates: { canonical: project.caseStudyUrl },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(project.slug);
  const isArchitecture = project.status === "Architecture Preview";
  const isInvoice = project.slug === "ai-invoice-processing-lab";

  return (
    <>
      <section className="bg-cream text-charcoal border-b border-charcoal/20">
        <div className="mx-auto max-w-[1440px] px-4 pt-8 pb-12 sm:px-8 sm:pt-14 sm:pb-16 lg:px-12">
          <Link
            href="/work"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-charcoal/75 hover:text-crimson transition-colors mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Our Work</span>
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 font-mono text-xs uppercase tracking-[0.14em]">
            <span className="text-crimson">{project.category}</span>
            <span
              className={`border px-2.5 py-1 text-[11px] ${
                isArchitecture
                  ? "border-burgundy/40 text-burgundy"
                  : "border-crimson/40 text-crimson"
              }`}
            >
              {project.status}
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.5rem,7.5vw,7rem)] leading-[0.9] tracking-[-0.02em] uppercase text-charcoal max-w-5xl">
            {project.title}
          </h1>

          <div className="mt-5 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <p className="max-w-2xl text-[15px] sm:text-lg leading-relaxed text-charcoal/80">
              {project.description}
            </p>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-fit min-h-[48px] items-center justify-center gap-2 border border-crimson bg-crimson px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-burgundy hover:border-burgundy"
              >
                <span>Visit Website</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>

          {/* High-Resolution Screenshot Frame */}
          <div className="mt-8 sm:mt-10 border border-charcoal/25 bg-charcoal">
            <div className="flex items-center justify-between bg-charcoal px-3 py-2.5 border-b border-cream/10">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-crimson" />
                <span className="h-2.5 w-2.5 rounded-full bg-rose" />
                <span className="h-2.5 w-2.5 rounded-full bg-cream/60" />
              </div>
              <span className="mx-auto truncate max-w-[75%] font-mono text-[10px] sm:text-xs text-cream/80">
                {project.browserLabel}
              </span>
              <span className="w-6" aria-hidden="true" />
            </div>

            {isInvoice ? (
              <div className="relative w-full aspect-video max-h-[620px]">
                <InvoiceWorkflowPreview />
              </div>
            ) : project.image && !isArchitecture ? (
              <div className="relative w-full aspect-video bg-offwhite overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${project.title} live website screenshot`}
                  width={project.imageWidth}
                  height={project.imageHeight}
                  quality={95}
                  sizes="(max-width: 768px) 100vw, (max-width: 1440px) 92vw, 1344px"
                  priority
                  className="h-full w-full object-cover object-top"
                />
              </div>
            ) : (
              <div className="w-full bg-[#131110] text-cream p-6 sm:p-10 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream/15 pb-4">
                  <span className="font-sans text-base sm:text-lg font-medium text-cream">
                    Smart Cafe Suite — Contactless Ordering &amp; Kitchen Display
                  </span>
                  <span className="border border-amber-400/40 px-2.5 py-1 font-mono text-xs text-amber-300">
                    Architecture Preview
                  </span>
                </div>
                <p className="max-w-2xl text-sm sm:text-base text-cream/80 leading-relaxed">
                  Guests scan table-specific QR codes to browse menus and
                  submit orders directly to a real-time Kitchen Display System
                  (KDS) with automated KOT generation.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-cream text-charcoal border-b border-charcoal/20">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-8 sm:space-y-10">
              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-crimson mb-3">
                  Project Overview
                </h2>
                <p className="text-[15px] sm:text-lg leading-relaxed text-charcoal/85">
                  {project.overview}
                </p>
              </div>

              <div className="border-t border-dashed border-charcoal/25 pt-7">
                <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-crimson mb-3">
                  Challenge
                </h2>
                <p className="text-[15px] sm:text-base leading-relaxed text-charcoal/80">
                  {project.challenge}
                </p>
              </div>

              <div className="border-t border-dashed border-charcoal/25 pt-7">
                <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-crimson mb-3">
                  Solution
                </h2>
                <p className="text-[15px] sm:text-base leading-relaxed text-charcoal/80">
                  {project.solution}
                </p>
              </div>

              {isInvoice && (
                <div id="architecture" className="scroll-mt-24 border border-charcoal/25 bg-offwhite p-5 sm:p-8 space-y-5">
                  <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-burgundy">
                    Workflow architecture
                  </h2>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      { title: "PDF intake", desc: "An upload form accepts a text-based invoice and extracts its readable content." },
                      { title: "Dual-mode extraction", desc: "Local rules process labeled fields; optional Gemini AI handles structured extraction, with an offline fallback on error." },
                      { title: "Validation gate", desc: "Required fields, date format, currency and invoice arithmetic are checked. Missing or inconsistent values are flagged." },
                      { title: "Reviewable output", desc: "Structured JSON and a readable results page present the extracted invoice fields. Every invoice requires human review." },
                    ].map((step) => (
                      <div key={step.title} className="border border-charcoal/20 bg-cream p-4">
                        <h3 className="font-display text-xl uppercase text-charcoal">{step.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-charcoal/80">{step.desc}</p>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-dashed border-charcoal/25 pt-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-display text-2xl uppercase text-charcoal">Verified local test</h3>
                      <span className="border border-crimson/40 px-2.5 py-1 font-mono text-xs text-crimson">Synthetic invoice</span>
                    </div>
                    <p className="mt-2 text-sm text-charcoal/80">Example Studio — DEMO-2026-001</p>
                    <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {[["Subtotal", "₹10,000"], ["Tax", "₹1,800"], ["Total", "₹11,800"]].map(([label, value]) => (
                        <div key={label} className="border border-charcoal/20 bg-cream p-3">
                          <p className="text-xs text-charcoal/70">{label}</p>
                          <p className="mt-1 font-display text-2xl text-charcoal">{value}</p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-3 text-sm font-medium text-crimson">Required fields and arithmetic passed; ready for human review.</p>
                  </div>
                  <p className="border-t border-charcoal/20 pt-4 text-sm leading-relaxed text-charcoal/75">
                    This is a local workflow demonstration, not a publicly hosted invoice processor. Scanned or image-only PDFs need additional OCR; database storage, payment automation and external approval actions are not part of this version.
                  </p>
                </div>
              )}

              {isArchitecture && (
                <div
                  id="architecture"
                  className="border border-charcoal/25 bg-offwhite p-5 sm:p-8 space-y-5"
                >
                  <div className="border-b border-dashed border-charcoal/25 pb-3">
                    <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-burgundy">
                      System Architecture
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      {
                        step: "01",
                        title: "Table QR Scan",
                        desc: "Zero-install digital menu per table",
                      },
                      {
                        step: "02",
                        title: "Order Payload",
                        desc: "Validated items sent via API & WebSockets",
                      },
                      {
                        step: "03",
                        title: "Kitchen Display",
                        desc: "Live KDS queue & automated KOT tickets",
                      },
                      {
                        step: "04",
                        title: "Status Sync",
                        desc: "Real-time preparation & billing updates",
                      },
                    ].map((node) => (
                      <div
                        key={node.step}
                        className="border border-charcoal/20 bg-cream p-4"
                      >
                        <span className="font-mono text-[11px] text-crimson">
                          {node.step}
                        </span>
                        <h3 className="mt-1.5 font-display text-xl uppercase text-charcoal">
                          {node.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-charcoal/75">
                          {node.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t border-dashed border-charcoal/25 pt-7">
                <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-burgundy mb-4">
                  Key Features
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-[15px] sm:text-base text-charcoal/85"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-crimson"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="border border-charcoal/25 bg-offwhite p-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-burgundy mb-4">
                  Technologies Used
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs text-charcoal border border-charcoal/25 bg-cream px-3 py-1.5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border border-crimson bg-crimson p-6 text-cream">
                <h2 className="font-display text-2xl sm:text-3xl uppercase leading-tight mb-5">
                  NEED A SIMILAR SOLUTION?
                </h2>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-cream bg-cream px-5 py-2.5 text-sm font-medium text-crimson hover:bg-burgundy hover:text-cream hover:border-burgundy transition-colors"
                >
                  <span>Start a Similar Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-cream text-charcoal border-b border-charcoal/20">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {prev && (
              <Link
                href={prev.caseStudyUrl}
                className="group border border-charcoal/25 p-5 sm:p-6 transition-colors hover:border-crimson"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-charcoal/65 group-hover:text-crimson">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous Project</span>
                </span>
                <p className="mt-2 font-display text-2xl sm:text-3xl uppercase text-charcoal group-hover:text-crimson transition-colors">
                  {prev.title}
                </p>
              </Link>
            )}

            {next && (
              <Link
                href={next.caseStudyUrl}
                className="group border border-charcoal/25 p-5 sm:p-6 text-left sm:text-right transition-colors hover:border-crimson"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-charcoal/65 group-hover:text-crimson">
                  <span>Next Project</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <p className="mt-2 font-display text-2xl sm:text-3xl uppercase text-charcoal group-hover:text-crimson transition-colors">
                  {next.title}
                </p>
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
