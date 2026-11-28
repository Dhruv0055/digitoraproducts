import React from "react";
import Image from "next/image";
import { ProjectItem } from "@/config/projects";
import { DigitoraLogo } from "@/components/brand/DigitoraLogo";

interface NativeProjectPosterProps {
  project: ProjectItem;
  priority?: boolean;
  isWide?: boolean;
}

function CrossStitchAndNeedleSvg() {
  return (
    <svg
      viewBox="0 0 360 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full h-auto max-h-[84px]"
    >
      {/* 4x3 Cross-stitch grid */}
      {[0, 1, 2, 3].map((col) =>
        [0, 1, 2].map((row) => {
          const cx = 18 + col * 16;
          const cy = 16 + row * 16;
          return (
            <g key={`${col}-${row}`} stroke="#C8102E" strokeWidth="1.75" strokeLinecap="square">
              <line x1={cx - 4.5} y1={cy - 4.5} x2={cx + 4.5} y2={cy + 4.5} />
              <line x1={cx + 4.5} y1={cy - 4.5} x2={cx - 4.5} y2={cy + 4.5} />
            </g>
          );
        })
      )}

      {/* Pixel scatter */}
      <rect x="98" y="12" width="10" height="10" fill="#C8102E" />
      <rect x="114" y="20" width="12" height="12" fill="#DD737D" />
      <rect x="104" y="34" width="10" height="10" fill="#DD737D" />
      <rect x="90" y="46" width="8" height="8" fill="#C8102E" />
      <rect x="122" y="56" width="6" height="6" fill="#5A0A14" />

      {/* Threaded needle */}
      <path
        d="M 10 88 C 68 62, 165 82, 232 68 C 282 57, 306 32, 326 12"
        stroke="#5A0A14"
        strokeWidth="1.4"
        fill="none"
      />
      <path
        d="M 148 90 C 205 64, 265 84, 354 66"
        stroke="#C8102E"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        fill="none"
      />
      <line x1="296" y1="42" x2="328" y2="10" stroke="#211B19" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="328" cy="10" r="2.5" fill="#F6EBDD" stroke="#211B19" strokeWidth="1.5" />
    </svg>
  );
}

function QrCafeArchitecturePreview() {
  return (
    <div className="w-full aspect-video bg-[#131110] text-cream p-4 sm:p-6 flex flex-col justify-between select-none overflow-hidden">
      <div className="flex items-center justify-between border-b border-cream/15 pb-3">
        <div className="flex items-center gap-2">
          <span className="border border-amber-400/60 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
            QR
          </span>
          <span className="font-sans text-xs sm:text-sm font-medium text-cream">
            Smart Cafe Suite
          </span>
        </div>
        <span className="border border-amber-400/40 px-2.5 py-0.5 font-mono text-[10px] text-amber-300">
          LIVE DINE-IN POS
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 my-auto py-3">
        <div className="sm:col-span-7 border border-amber-400/25 bg-[#1B1815] p-3.5 sm:p-4 space-y-2.5">
          <span className="inline-block border border-amber-400/35 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-amber-300">
            DYNAMIC TABLE QR &amp; INSTANT MENU
          </span>
          <p className="font-sans text-sm sm:text-base font-semibold leading-snug text-cream">
            Contactless Ordering &amp;{" "}
            <span className="text-amber-300">Kitchen Display System</span>
          </p>
          <div className="flex items-center justify-between border border-cream/15 bg-black/30 px-3 py-2">
            <div>
              <p className="font-mono text-[10px] text-cream">
                Table #04 • 3 Items Placed
              </p>
              <p className="font-mono text-[9px] text-cream/60">
                WebSockets KOT Sync • Sub-second
              </p>
            </div>
            <span className="bg-amber-400 px-2 py-0.5 font-mono text-[9px] font-semibold text-black">
              LIVE KOT
            </span>
          </div>
        </div>

        <div className="sm:col-span-5 flex flex-col justify-between border border-cream/15 bg-[#181513] p-3.5 space-y-2">
          <p className="font-mono text-[9px] uppercase tracking-wider text-amber-300">
            05 // ARCHITECTURE
          </p>
          <p className="font-sans text-xs font-semibold text-cream">
            QR Cafe &amp; Dine Management
          </p>
          <ul className="space-y-1 font-mono text-[9px] text-cream/75">
            <li>+ Table QR digital menus</li>
            <li>+ Real-time KDS &amp; KOT tickets</li>
            <li>+ PostgreSQL + WebSockets</li>
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-cream/15 pt-2.5 font-mono text-[9px] text-cream/60">
        <span>QR DINING ARCHITECTURE</span>
        <span className="text-amber-300">CONCEPT PREVIEW</span>
      </div>
    </div>
  );
}

export function NativeProjectPoster({
  project,
  priority = false,
  isWide = false,
}: NativeProjectPosterProps) {
  const isArchitecture = project.status === "Architecture Preview";

  return (
    <div className="relative w-full bg-cream swiss-grid-bg border border-charcoal/25 p-4 sm:p-6 lg:p-7 transition-colors duration-300 group-hover:border-crimson">
      {/* Top Poster Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-crimson/35 pb-3 mb-5">
        <DigitoraLogo sizeClass="h-10 w-10 sm:h-11 sm:w-11" />
        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-burgundy font-medium">
          {project.posterCategoryLabel}
        </span>
      </div>

      {/* Main Poster Grid: Stacks cleanly on mobile, asymmetric on desktop */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7 items-start">
        {/* Left Info Column */}
        <div
          className={`${
            isWide ? "lg:col-span-4" : "lg:col-span-5"
          } space-y-4`}
        >
          <div>
            <h3 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[0.88] tracking-[-0.015em] uppercase text-crimson">
              {project.title}
            </h3>
            <p className="mt-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-burgundy border-b border-crimson/35 pb-2">
              {project.subtitle}
            </p>
          </div>

          <p className="text-xs sm:text-sm leading-relaxed text-charcoal/85">
            {project.description}
          </p>

          {/* Feature Checklist with [X] cross-stitch squares */}
          <ul className="border-t border-charcoal/20 pt-2 space-y-1.5">
            {project.features.slice(0, 4).map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2.5 border-b border-charcoal/15 pb-1.5 text-xs font-medium text-charcoal"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-4 w-4 shrink-0 items-center justify-center bg-crimson font-mono text-[9px] text-cream"
                >
                  ×
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-charcoal/35 bg-offwhite/80 px-2 py-0.5 font-mono text-[10px] text-charcoal"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Right Visual Column: SVG Stitch-to-Pixel + Crisp Browser Screenshot */}
        <div
          className={`${
            isWide ? "lg:col-span-8" : "lg:col-span-7"
          } space-y-2`}
        >
          <div className="hidden sm:block">
            <CrossStitchAndNeedleSvg />
          </div>

          {/* Browser Window with Crimson Offset Block */}
          <div className="relative pr-2 pb-2 sm:pr-3 sm:pb-3">
            {/* Solid Crimson offset layer */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-2 translate-y-2 sm:translate-x-3 sm:translate-y-3 bg-crimson"
            />

            <div className="relative z-10 border border-charcoal bg-charcoal overflow-hidden">
              {/* Browser Chrome Bar */}
              <div className="flex items-center justify-between bg-charcoal px-3 py-2 border-b border-cream/10">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-crimson" />
                  <span className="h-2.5 w-2.5 rounded-full bg-rose" />
                  <span className="h-2.5 w-2.5 rounded-full bg-cream/60" />
                </div>

                <span className="mx-auto truncate max-w-[75%] border border-cream/15 bg-black/40 px-3 py-0.5 font-mono text-[10px] text-cream/85">
                  {project.browserLabel}
                </span>

                <span className="w-8" aria-hidden="true" />
              </div>

              {/* Screenshot or Native Architecture UI */}
              <div className="relative w-full aspect-video bg-offwhite overflow-hidden">
                {project.image && !isArchitecture ? (
                  <Image
                    src={project.image}
                    alt={`${project.title} live website screenshot`}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    quality={95}
                    sizes={
                      isWide
                        ? "(max-width: 768px) 100vw, (max-width: 1280px) 75vw, 920px"
                        : "(max-width: 768px) 100vw, (max-width: 1280px) 55vw, 680px"
                    }
                    priority={priority}
                    loading={priority ? "eager" : "lazy"}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                ) : (
                  <QrCafeArchitecturePreview />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Poster Footer Bar */}
      <div className="mt-5 flex items-center justify-between gap-4 border-t border-crimson/35 pt-3">
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="h-2 w-2 bg-crimson" />
          <span className="h-2 w-2 bg-rose" />
          <span className="h-1.5 w-1.5 bg-burgundy" />
        </div>

        <span className="bg-crimson px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cream">
          {isArchitecture
            ? "ARCHITECTURE PREVIEW →"
            : "CASE STUDY / LIVE PROJECT →"}
        </span>
      </div>
    </div>
  );
}
