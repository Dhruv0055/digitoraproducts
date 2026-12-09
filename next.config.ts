import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/", destination: "/studio-home.html", permanent: false }];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 95, 100],
  },
};

export default nextConfig;
