import type { ReactNode } from "react";

import type { Metadata } from "next";

import { QueryProvider } from "@/components/providers/query-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";

import { site } from "@/config/site";

import { siteMetadata } from "@/lib/seo";

import { fontVariables } from "./fonts";

import "./globals.css";

export const metadata: Metadata = siteMetadata;

type RootLayoutProps = Readonly<{ children: ReactNode }>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang={site.language} className={fontVariables} suppressHydrationWarning>
      <body className="min-h-svh">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-card focus:px-4 focus:py-2 focus:text-card-foreground focus:shadow-lg"
          >
            Skip to content
          </a>
          <main id="main-content" tabIndex={-1}>
            <QueryProvider>{children}</QueryProvider>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
