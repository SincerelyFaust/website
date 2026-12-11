import type { ReactNode } from "react";

import type { Metadata } from "next";

import { DM_Sans, IBM_Plex_Mono } from "next/font/google";

import { QueryProvider } from "@/components/providers/query-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";

import { site } from "@/config/site";

import { siteMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = siteMetadata;

type RootLayoutProps = Readonly<{ children: ReactNode }>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang={site.language} suppressHydrationWarning>
      <body className={cn(dmSans.variable, ibmPlexMono.variable, "min-h-svh")}>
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
