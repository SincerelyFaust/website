"use client";

import { ThemeProvider } from "@/components/providers/theme-provider";

import { site } from "@/config/site";

import { ErrorContent, type ErrorPageProps } from "./_components/error-content";
import { fontVariables } from "./fonts";

import "./globals.css";

export default function GlobalErrorPage({ reset }: ErrorPageProps) {
  return (
    <html lang={site.language} className={fontVariables} suppressHydrationWarning>
      <body className="min-h-svh">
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
