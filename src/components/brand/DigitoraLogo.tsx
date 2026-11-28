import React from "react";
import Image from "next/image";

interface DigitoraLogoProps {
  variant?: "dark" | "light";
  sizeClass?: string;
  className?: string;
  priority?: boolean;
}

/**
 * Original DIGITORA brand logo.
 * Renders the high-resolution transparent PNG at its original proportions
 * with object-fit: contain and no borders, shadows, or distortions.
 */
export function DigitoraLogo({
  sizeClass = "h-12 w-12",
  className = "",
  priority = false,
}: DigitoraLogoProps) {
  return (
    <span className={`inline-block shrink-0 ${sizeClass} ${className}`}>
      <Image
        src="/images/brand/digitora-logo.png"
        alt="DIGITORA — Independent Digital Studio logo"
        width={1024}
        height={1024}
        quality={100}
        priority={priority}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
