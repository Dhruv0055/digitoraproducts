import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectItem } from "@/config/projects";
import { NativeProjectPoster } from "@/components/work/NativeProjectPoster";

interface ProjectPosterCardProps {
  project: ProjectItem;
  priority?: boolean;
  isWide?: boolean;
  className?: string;
}

export function ProjectPosterCard({
  project,
  priority = false,
  isWide = false,
  className = "",
}: ProjectPosterCardProps) {
  return (
    <article className={`work-project-item flex flex-col ${className}`}>
      <Link
        href={project.caseStudyUrl}
        className="group relative block focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
      >
        <div className="work-image-mask">
          <NativeProjectPoster
            project={project}
            priority={priority}
            isWide={isWide}
          />
        </div>
      </Link>

      {/* Essential Project Information */}
      <div className="work-text-reveal mt-5 space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-charcoal">
            <Link
              href={project.caseStudyUrl}
              className="hover:text-crimson transition-colors"
            >
              {project.title}
            </Link>
          </h3>
          <span className="font-mono text-xs text-crimson">
            {project.category}
          </span>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-charcoal/80">
          {project.description}
        </p>

        <div className="border-t border-crimson/45 pt-4 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={project.caseStudyUrl}
            className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-charcoal hover:text-crimson transition-colors py-1"
          >
            <span>View Project</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/ext inline-flex items-center gap-1.5 text-sm font-medium text-crimson hover:text-burgundy transition-colors py-1"
            >
              <span>Visit Website</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          ) : (
            <Link
              href={`${project.caseStudyUrl}#architecture`}
              className="group/arch inline-flex items-center gap-1.5 text-sm font-medium text-burgundy hover:text-crimson transition-colors py-1"
            >
              <span>View Architecture</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover/arch:translate-x-0.5 group-hover/arch:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
