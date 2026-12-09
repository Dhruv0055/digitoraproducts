import React from "react";
import { ScrollAmbientLight } from "@/components/motion/ScrollAmbientLight";
import { HeroSection } from "@/components/sections/HeroSection";
import { N8nShowcaseSection } from "@/components/sections/N8nShowcaseSection";
import { ServicesDirectorySection } from "@/components/sections/ServicesDirectorySection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { AboutStudioSection } from "@/components/sections/AboutStudioSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <div className="relative bg-obsidian text-studio-text overflow-hidden">
      <ScrollAmbientLight />
      <HeroSection />
      <ServicesDirectorySection />
      <SelectedWorkSection />
      <N8nShowcaseSection />
      <TechnologySection />
      <AboutStudioSection />
      <FaqSection />
      <ContactSection />
    </div>
  );
}
