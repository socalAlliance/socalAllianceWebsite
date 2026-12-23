import type { NextConfig } from "next";

// Plain static files in out/, served the same way as the current site.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
