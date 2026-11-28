import type { Metadata } from "next";
import { WorkGalleryClient } from "@/components/work/WorkGalleryClient";
import { ProjectNextCtaSection } from "@/components/sections/ProjectNextCtaSection";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore DIGITORA's selected websites, digital platforms, and custom software architectures including Jivani Skin Clinic, Praval Jewels, Ryqon Digitals, Mahadev Fitness Gym, and QR Cafe & Dine Management.",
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
