"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";

export function MobileQuickBar() {
  const pathname = usePathname();
  const [hiddenBySection, setHiddenBySection] = useState(false);

  useEffect(() => {
    if (pathname === "/contact") {
      setHiddenBySection(true);
      return;
    }

    const targets = [
      document.getElementById("contact"),
      document.querySelector("footer"),
    ].filter((el): el is HTMLElement => Boolean(el));

    if (targets.length === 0) {
      setHiddenBySection(false);
      return;
    }

    const visibleMap = new Map<Element, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleMap.set(entry.target, entry.isIntersecting);
        });
        const anyVisible = Array.from(visibleMap.values()).some(Boolean);
        setHiddenBySection(anyVisible);
      },
      { threshold: 0.05 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname === "/contact" || hiddenBySection) {
    return null;
  }

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-cream/25 bg-burgundy/95 backdrop-blur-sm pb-[env(safe-area-inset-bottom)]"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="grid grid-cols-2 divide-x divide-cream/25">
        <a
          href={siteConfig.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] items-center justify-center gap-2 px-3 py-3 text-sm font-medium text-cream hover:bg-crimson transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cream"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <Link
          href="/contact"
          className="flex min-h-[48px] items-center justify-center bg-crimson px-3 py-3 text-sm font-medium text-cream hover:bg-burgundy transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cream"
        >
          Start a Project
        </Link>
      </div>
    </div>
  );
}
