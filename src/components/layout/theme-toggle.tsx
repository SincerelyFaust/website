"use client";

import { useId, useSyncExternalStore } from "react";

import { useTheme } from "next-themes";

const options = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const;

type Theme = (typeof options)[number]["value"];

// Read the saved preference only after hydration to keep the initial markup consistent.
const subscribe = () => () => undefined;
const getSnapshot = () => true;
const getServerSnapshot = () => false;

function ThemeIcon({ theme }: { theme: Theme }) {
  return (
    <svg
      className="size-3.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {theme === "light" ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </>
      ) : theme === "dark" ? (
        <path d="M20.4 15.6A8.5 8.5 0 0 1 8.4 3.6 8.5 8.5 0 1 0 20.4 15.6Z" />
      ) : (
        <>
          <rect x="3" y="4" width="18" height="13" rx="2" />
          <path d="M12 17v4M8 21h8" />
        </>
      )}
    </svg>
  );
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const hydrated = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const name = useId();
  const selected = hydrated && (theme === "light" || theme === "dark") ? theme : "system";

  return (
    <fieldset className="flex min-w-0 items-center gap-3">
      <legend className="sr-only">Theme</legend>
      <span
        aria-hidden="true"
        className="hidden font-mono text-[10px] font-semibold tracking-[0.095em] text-zinc-600 sm:block dark:text-zinc-400"
      >
        THEME
      </span>
      <div className="grid grid-cols-3 gap-0.5 rounded-md border border-zinc-200 p-0.5 dark:border-zinc-800">
        {options.map((option) => (
          <label key={option.value} className="relative cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selected === option.value}
              onChange={() => setTheme(option.value)}
              className="peer sr-only"
            />
            <span className="flex min-h-10 items-center justify-center gap-1.5 rounded-sm px-2.5 font-mono text-[10px] font-medium text-zinc-600 transition-colors peer-checked:bg-zinc-950 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-current hover:bg-zinc-100 peer-checked:hover:bg-zinc-800 motion-reduce:transition-none dark:text-zinc-400 dark:peer-checked:bg-zinc-100 dark:peer-checked:text-zinc-950 dark:hover:bg-zinc-800 dark:peer-checked:hover:bg-zinc-200">
              <ThemeIcon theme={option.value} />
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
