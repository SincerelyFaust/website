"use client";

import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => {
        const currentTheme =
          resolvedTheme ??
          (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
        setTheme(currentTheme === "dark" ? "light" : "dark");
      }}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-transparent text-zinc-950 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
    >
      {/* CSS handles the icon and label so server and client markup always match. */}
      <svg
        className="size-4.5 dark:hidden"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.4 15.6A8.5 8.5 0 0 1 8.4 3.6 8.5 8.5 0 1 0 20.4 15.6Z" />
      </svg>
      <svg
        className="hidden size-4.5 dark:block"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    </button>
  );
}
