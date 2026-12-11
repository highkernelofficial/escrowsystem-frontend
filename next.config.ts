import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Deployment-ready config */
  output: "standalone",
  // algosdk v3 is ESM-only — must be transpiled by Next.js webpack
  transpilePackages: ["algosdk"],
  async rewrites() {
    const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
    return [
      {
        source: "/api/backend/:path*",
        destination: `${backendUrl}/:path*`,
      },
    ];
  },
};

export default nextConfig;
