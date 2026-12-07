import type { KnipConfig } from "knip";

// Vinext discovers App Router entrypoints without the Next.js runtime.
const config: KnipConfig = {
  entry: ["src/app/**/*.{ts,tsx}", "cloudflare.config.ts", "next.config.ts", "vite.config.ts"],
  project: ["src/**/*.{ts,tsx}", "*.{ts,mts,mjs}"],
  // These module specifiers are implemented by vinext.
  ignoreUnresolved: ["next", "next/image", "next/link", "next/font/google"],
  ignoreDependencies: ["next"],
};

export default config;
