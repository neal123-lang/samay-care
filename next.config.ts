import type { NextConfig } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://samaycare.com";
const apexHost = new URL(siteUrl).host;

const nextConfig: NextConfig = {
  async redirects() {
    // One canonical host: send www.* to the apex so the same page is never
    // indexed under two hostnames.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: `www.${apexHost}` }],
        destination: `${siteUrl}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
