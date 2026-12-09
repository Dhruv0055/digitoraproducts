"use client";

import React from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { siteConfig } from "@/config/site";

function TechLogo({ name }: { name: string }) {
  switch (name) {
    case "React":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#61DAFB]" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-offwhite" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8.5 16V8l8.5 11" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8v4.5" strokeLinecap="round" />
        </svg>
      );
    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <text x="13" y="18" textAnchor="middle" fontSize="10" fontWeight="800" fill="#101213" fontFamily="monospace">
            JS
          </text>
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
          <text x="13" y="18" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF" fontFamily="monospace">
            TS
          </text>
        </svg>
      );
    case "Python":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M12 2c-3.3 0-3 1.5-3 1.5V6h6v1H7.5S4 6.6 4 10.5 6.8 14 6.8 14H8v-2.2S7.9 9 10.8 9h4.4s2.5 0 2.5-2.4V4.5S18 2 12 2z" fill="#3776AB" />
          <path d="M12 22c3.3 0 3-1.5 3-1.5V18H9v-1h7.5s3.5.4 3.5-3.5-2.8-3.5-2.8-3.5H16v2.2s.1 2.8-2.8 2.8H8.8s-2.5 0-2.5 2.4v2.1S6 22 12 22z" fill="#FFD43B" />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#5FA04E]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <polygon points="12,2 20.5,7 20.5,17 12,22 3.5,17 3.5,7" />
          <path d="M9.5 14.5V9.5l5 5V9.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Java":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#F89820]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M6 12h10a2 2 0 0 1 0 4H6z" />
          <path d="M16 12h2.5a1.5 1.5 0 0 1 0 3H16" />
          <path d="M5 19h13" strokeLinecap="round" />
          <path d="M9 8c0-1.5 1.5-2 1.5-3.5M13 8c0-1.5 1.5-2 1.5-3.5" strokeLinecap="round" />
        </svg>
      );
    case "Spring Boot":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#6DB33F]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M19.5 4.5C12 4.5 5.5 9.5 5.5 16.5c0 1.2.3 2.3.8 3.2 4.5.8 11.2-2.2 13.2-15.2z" />
          <path d="M5 19.5c3.5-3.5 7-6.5 11.5-9.5" strokeLinecap="round" />
        </svg>
      );
    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#00758F]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" />
          <path d="M4.5 6.5v11c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-11" />
          <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
        </svg>
      );
    case "Supabase":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#3ECF8E]" fill="currentColor" aria-hidden="true">
          <path d="M13.3 21.3c-.6.8-1.9.3-1.9-.7V13h7.8c1.4 0 2.2 1.6 1.3 2.7l-7.2 5.6zM10.7 2.7c.6-.8 1.9-.3 1.9.7V11H4.8c-1.4 0-2.2-1.6-1.3-2.7l7.2-5.6z" />
        </svg>
      );
    case "n8n":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#EA4B71]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="5" cy="12" r="2.2" />
          <circle cx="12" cy="7" r="2.2" />
          <circle cx="12" cy="17" r="2.2" />
          <circle cx="19" cy="12" r="2.2" />
          <path d="M7 11l3-3M7 13l3 3M14 8l3 3M14 16l3-3" />
        </svg>
      );
    case "Make":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#A855F7]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="6" width="4" height="12" rx="1" />
          <rect x="10" y="4" width="4" height="16" rx="1" />
          <rect x="17" y="8" width="4" height="10" rx="1" />
        </svg>
      );
    case "OpenAI":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-offwhite" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <polygon points="12,6.5 16.8,9.2 16.8,14.8 12,17.5 7.2,14.8 7.2,9.2" />
        </svg>
      );
    case "Gemini":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#8AB4F8]" fill="currentColor" aria-hidden="true">
          <path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z" />
        </svg>
      );
    case "Figma":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M9 3h3v6H9a3 3 0 0 1 0-6z" fill="#F24E1E" />
          <path d="M12 3h3a3 3 0 0 1 0 6h-3V3z" fill="#FF7262" />
          <path d="M9 9h3v6H9a3 3 0 0 1 0-6z" fill="#A259FF" />
          <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
          <path d="M9 15h3v3a3 3 0 1 1-3-3z" fill="#0ACF83" />
        </svg>
      );
    case "Vercel":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-offwhite" fill="currentColor" aria-hidden="true">
          <polygon points="12,4 21,19.5 3,19.5" />
        </svg>
      );
    default:
      return (
        <span className="h-6 w-6 rounded bg-mint/20 text-mint font-mono text-xs grid place-items-center">
          {name.slice(0, 2)}
        </span>
      );
  }
}

export function TechnologySection() {
  return (
    <section
      id="technologies"
      className="relative z-10 border-b border-studio-line/70 bg-obsidian/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <ScrollReveal
          variant="fade-up"
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-mint mb-3">
              Tech Stack
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-studio-text">
              Technologies we <span className="text-mint">build with.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm sm:text-base text-studio-muted">
            Production frameworks, databases, and automation engines powering
            every client system.
          </p>
        </ScrollReveal>

        <ScrollReveal
          variant="fade-up"
          staggerSelector=".tech-logo-card"
          className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-8"
        >
          {siteConfig.technologies.map((tech) => (
            <div
              key={tech.name}
              className="tech-logo-card group flex flex-col items-center justify-center gap-3 rounded-xl border border-studio-line bg-surface/85 px-3 py-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-mint/55"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-studio-line bg-obsidian/80 transition-transform duration-300 group-hover:scale-110">
                <TechLogo name={tech.name} />
              </div>
              <div>
                <p className="text-xs font-semibold text-studio-text">
                  {tech.name}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-studio-muted">
                  {tech.category}
                </p>
              </div>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
