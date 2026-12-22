import type { Metadata } from "next";
import { WorkGalleryClient } from "@/components/work/WorkGalleryClient";
import { ProjectNextCtaSection } from "@/components/sections/ProjectNextCtaSection";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore DIGITORA's selected websites, digital platforms, custom software, and AI automation projects including the AI Invoice Processing Lab.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <WorkGalleryClient />
      <ProjectNextCtaSection />
    </>
  );
}
