import React from "react";
import { MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";

export function WhatsAppButton() {
  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DIGITORA on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 border border-cream/40 bg-burgundy px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-cream transition-colors hover:bg-crimson hover:border-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
    >
      <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
