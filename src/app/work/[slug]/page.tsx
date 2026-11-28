import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import {
  getAdjacentProjects,
  getProjectBySlug,
  projects,
} from "@/config/projects";
import { NativeProjectPoster } from "@/components/work/NativeProjectPoster";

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

  return (
    <>
      <section className="bg-cream text-charcoal border-b border-charcoal/20">
        <div className="mx-auto max-w-[1440px] px-4 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20 lg:px-12">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-charcoal/70 hover:text-crimson transition-colors mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>BACK TO ALL WORK</span>
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-4 mb-5 font-mono text-xs uppercase tracking-[0.16em]">
            <div className="flex items-center gap-3">
              <span className="text-crimson font-medium">{project.id}</span>
              <span className="text-charcoal/30">/</span>
              <span className="text-charcoal/80">{project.category}</span>
            </div>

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

          <h1 className="font-display text-[clamp(3.25rem,8vw,7.5rem)] leading-[0.88] tracking-[-0.02em] uppercase text-charcoal max-w-5xl">
            {project.title}
          </h1>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-charcoal/80">
              {project.description}
            </p>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 border border-crimson bg-crimson px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-cream transition-colors hover:bg-burgundy hover:border-burgundy"
              >
                <span>Visit Live Website</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>

          {/* Native HTML/CSS/SVG Poster with High-DPI Screenshot */}
          <div className="mt-10 group">
            <NativeProjectPoster project={project} priority isWide />
          </div>
        </div>
      </section>

      <section className="bg-cream text-charcoal border-b border-charcoal/20">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-crimson mb-3">
                  01 / PROJECT OVERVIEW
                </p>
                <p className="text-base sm:text-lg leading-relaxed text-charcoal/85">
                  {project.overview}
                </p>
              </div>

              <div className="border-t border-dashed border-charcoal/25 pt-8">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-crimson mb-3">
                  02 / BUSINESS CHALLENGE
                </p>
                <p className="text-base leading-relaxed text-charcoal/80">
                  {project.challenge}
                </p>
              </div>

              <div className="border-t border-dashed border-charcoal/25 pt-8">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-crimson mb-3">
                  03 / {isArchitecture ? "PROPOSED ARCHITECTURE" : "IMPLEMENTED SOLUTION"}
                </p>
                <p className="text-base leading-relaxed text-charcoal/80">
                  {project.solution}
                </p>
              </div>

              {isArchitecture && (
                <div
                  id="architecture"
                  className="border border-charcoal/25 bg-offwhite p-6 sm:p-8 space-y-6"
                >
                  <div className="border-b border-dashed border-charcoal/25 pb-3">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-burgundy">
                      System Architecture
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                    {[
                      {
                        step: "01",
                        title: "TABLE QR SCAN",
                        desc: "Instant zero-install digital menu per table",
                      },
                      {
                        step: "02",
                        title: "ORDER PAYLOAD",
                        desc: "Validated items sent via API & WebSockets",
                      },
                      {
                        step: "03",
                        title: "KITCHEN DISPLAY",
                        desc: "Live KDS queue & automated KOT tickets",
                      },
                      {
                        step: "04",
                        title: "STATUS SYNC",
                        desc: "Real-time preparation & billing updates",
                      },
                    ].map((node) => (
                      <div
                        key={node.step}
                        className="border border-charcoal/20 bg-cream p-4"
                      >
                        <span className="font-mono text-[11px] text-crimson">
                          [{node.step}]
                        </span>
                        <h3 className="mt-2 font-display text-xl uppercase text-charcoal">
                          {node.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-charcoal/75">
                          {node.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t border-dashed border-charcoal/25 pt-8">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-burgundy mb-4">
                  04 / MAIN FEATURES
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-charcoal/85"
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
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-burgundy mb-4">
                  TECHNOLOGY STACK
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs uppercase text-charcoal border border-charcoal/25 bg-cream px-3 py-1.5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-between border border-charcoal bg-cream px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-charcoal hover:border-crimson hover:text-crimson transition-colors"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              <div className="border border-crimson bg-crimson p-6 text-cream">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cream/80 mb-2">
                  START A SIMILAR PROJECT
                </p>
                <p className="font-display text-3xl uppercase leading-tight mb-5">
                  NEED A TAILORED {project.title}?
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 border border-cream bg-cream px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-crimson hover:bg-burgundy hover:text-cream hover:border-burgundy transition-colors"
                >
                  <span>START A SIMILAR PROJECT</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-cream text-charcoal border-b border-charcoal/20">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {prev && (
              <Link
                href={prev.caseStudyUrl}
                className="group border border-charcoal/25 p-6 transition-colors hover:border-crimson"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-charcoal/65 group-hover:text-crimson">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>PREVIOUS PROJECT</span>
                </span>
                <p className="mt-2 font-display text-3xl uppercase text-charcoal group-hover:text-crimson transition-colors">
                  {prev.title}
                </p>
              </Link>
            )}

            {next && (
              <Link
                href={next.caseStudyUrl}
                className="group border border-charcoal/25 p-6 text-left sm:text-right transition-colors hover:border-crimson"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-charcoal/65 group-hover:text-crimson">
                  <span>NEXT PROJECT</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <p className="mt-2 font-display text-3xl uppercase text-charcoal group-hover:text-crimson transition-colors">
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
