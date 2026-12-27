import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { BASE_PATH } from "./src/lib/base-path";

const config = (phase: string): NextConfig => ({
  output: "export",
  basePath: BASE_PATH,
  pageExtensions:
    phase === PHASE_DEVELOPMENT_SERVER
      ? ["dev.tsx", "tsx", "ts", "jsx", "js"]
      : undefined,
  images: {
    unoptimized: true,
  },
});

export default config;
