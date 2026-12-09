import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Syne, JetBrains_Mono, Share_Tech_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileQuickBar } from "@/components/layout/MobileQuickBar";
import { siteConfig } from "@/config/site";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-share-tech",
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
      className={`dark ${plusJakarta.variable} ${syne.variable} ${jetbrainsMono.variable} ${shareTechMono.variable}`}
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
