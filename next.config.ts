import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static-first: the single page is prerendered; images served as optimized
  // WebP from /public with long-cache headers for instant repeat loads.
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/webp"],
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
