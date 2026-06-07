import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    deviceSizes: [360, 384, 414, 640, 750, 828, 1080, 1200, 1920],
    localPatterns: [
      {
        pathname: "/products/**"
      }
    ]
  }
};

export default nextConfig;
