import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/studio-home.html", destination: "/", permanent: true },
      { source: "/studio/services.html", destination: "/services", permanent: true },
      { source: "/studio/work.html", destination: "/work", permanent: true },
      { source: "/studio/automation.html", destination: "/n8n-nodes", permanent: true },
      { source: "/studio/walkthrough.html", destination: "/walkthrough", permanent: true },
      { source: "/studio/review.html", destination: "/review", permanent: true },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 95, 100],
  },
};

export default nextConfig;
