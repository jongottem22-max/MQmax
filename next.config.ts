import { readFileSync } from "node:fs";
import type { NextConfig } from "next";

const pages = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
const nextConfig: NextConfig = {
  devIndicators: false,
  images: { qualities: [75, 85, 90], unoptimized: pages },
};

if (pages) {
  nextConfig.output = "export";
  nextConfig.trailingSlash = true;
  // Export pages and metadata (.tsx), not the Node-only API handlers (route.ts).
  nextConfig.pageExtensions = ["tsx"];
  const domain = readFileSync("public/CNAME", "utf8").trim();
  nextConfig.env = { SITE_URL: `https://${domain}` };
} else {
  nextConfig.redirects = async () => [
    { source: "/fr", destination: "/", permanent: true },
  ];
}

export default nextConfig;
