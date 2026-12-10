"use client";

import { type ReactNode, useEffect } from "react";

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";

import { site } from "@/config/site";

type ThemeProviderProps = Readonly<{ children: ReactNode }>;

function ThemePreferenceGuard() {
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    if (theme !== undefined && theme !== "light" && theme !== "dark" && theme !== "system") {
      setTheme("system");
    }
  }, [theme, setTheme]);

  return null;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      storageKey={site.theme.storageKey}
      defaultTheme={site.theme.defaultTheme}
      enableSystem
      disableTransitionOnChange
    >
      <ThemePreferenceGuard />
      {children}
    </NextThemesProvider>
  );
}
