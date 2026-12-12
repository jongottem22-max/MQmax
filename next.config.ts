import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: { qualities: [75, 85, 90] },
  async redirects() {
    // French is now the default. Keep any previously shared /fr links working.
    return [{ source: "/fr", destination: "/", permanent: true }];
  },
};

export default nextConfig;
