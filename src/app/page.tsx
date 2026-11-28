import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesDirectorySection } from "@/components/sections/ServicesDirectorySection";
import { AutomationFeatureSection } from "@/components/sections/AutomationFeatureSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { AboutStudioSection } from "@/components/sections/AboutStudioSection";
import { ProcessTimelineSection } from "@/components/sections/ProcessTimelineSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesDirectorySection />
      <AutomationFeatureSection />
      <SelectedWorkSection />
      <AboutStudioSection />
      <ProcessTimelineSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
