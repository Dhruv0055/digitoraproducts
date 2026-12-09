import type { Metadata } from "next";
import { Silkscreen, Space_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileQuickBar } from "@/components/layout/MobileQuickBar";
import { siteConfig } from "@/config/site";

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-silkscreen",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "DIGITORA | Website Development & AI Automation Agency",
    template: "%s | DIGITORA",
  },
  description: siteConfig.description,
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  keywords: [
    "AI automation agency",
    "Website development services",
    "Web design agency",
    "Custom software development",
    "AI chatbot development",
    "SEO services",
    "DIGITORA",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "DIGITORA | Website Development & AI Automation Agency",
    description: siteConfig.description,
    images: [
      {
        url: "/images/brand/digitora-logo.png",
        width: 1024,
        height: 1024,
        alt: "DIGITORA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DIGITORA | Website Development & AI Automation Agency",
    description: siteConfig.description,
    images: ["/images/brand/digitora-logo.png"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    sameAs: [siteConfig.social.instagramUrl],
    serviceType: [
      "Website Development",
      "Web Design & UI/UX",
      "AI Automation",
      "AI Chatbots & Agents",
      "SEO Services",
      "Custom Software Development",
      "Branding & Creative Design",
      "Maintenance & Support",
    ],
  };

  return (
    <html
      lang="en"
      className={`dark ${silkscreen.variable} ${spaceMono.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-obsidian text-studio-text font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Navbar />
        <main className="flex-1 pt-16 md:pt-20">{children}</main>
        <Footer />
        <MobileQuickBar />
      </body>
    </html>
  );
}
