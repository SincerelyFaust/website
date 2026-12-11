import type { KnipConfig } from "knip";

// Vinext discovers App Router entrypoints without the Next.js runtime.
const config: KnipConfig = {
  entry: [
    "src/app/**/*.{ts,tsx}",
    "!src/app/**/_*/**",
    "cloudflare.config.ts",
    "next.config.ts",
    "vite.config.ts",
    "vite.local.config.ts",
  ],
  project: ["src/**/*.{ts,tsx}", "*.{ts,mts,mjs}"],
  // These module specifiers are implemented by vinext.
  ignoreUnresolved: ["next", "next/image", "next/link", "next/font/google"],
  // shadcn supplies the Tailwind CSS preset; next is a virtual module namespace.
  ignoreDependencies: ["shadcn", "next"],
};

export default config;
