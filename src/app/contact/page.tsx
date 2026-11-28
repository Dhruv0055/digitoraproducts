import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { INQUIRY_SERVICE_OPTIONS } from "@/lib/inquirySchema";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with DIGITORA. Share your goals for AI automation, web development, UI/UX design, SEO, or custom software.",
  alternates: { canonical: "/contact" },
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service } = await searchParams;
  const matchedService = service
    ? INQUIRY_SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === service.toLowerCase()
      )
    : undefined;

  return (
    <div className="pt-4">
      <ContactSection
        defaultServices={matchedService ? [matchedService] : []}
      />
    </div>
  );
}
