"use client";

import { ThemeProvider } from "@/components/providers/theme-provider";

import { site } from "@/config/site";

import { ErrorContent, type ErrorPageProps } from "./_components/error-content";

import "./globals.css";

export default function GlobalErrorPage({ reset }: ErrorPageProps) {
  return (
    <html lang={site.language} suppressHydrationWarning>
      <body className="min-h-svh bg-[#fafafa] font-sans text-zinc-950 antialiased dark:bg-[#101010] dark:text-zinc-100">
        <ThemeProvider>
          <main id="main-content" tabIndex={-1}>
            <ErrorContent
              eyebrow="ERROR / SOMETHING WENT WRONG"
              heading="Something went wrong."
              description="The site couldn't load. Please try refreshing this page."
              onRetry={reset}
            />
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
