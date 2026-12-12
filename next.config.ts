import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function config(phase: string): NextConfig {
  const common: NextConfig = {
    trailingSlash: true,
    agentRules: false,
    experimental: { agentUpgrade: false },
    images: { unoptimized: true },
  };
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    const api = process.env.SCA_DEV_API_ORIGIN || "http://127.0.0.1:3001";
    return {
      ...common,
      async rewrites() {
        return [
          { source: "/api/:path*", destination: `${api}/api/:path*` },
          {
            source: "/downloads/:path*",
            destination: `${api}/downloads/:path*`,
          },
        ];
      },
    };
  }
  return { ...common, output: "export" };
}
