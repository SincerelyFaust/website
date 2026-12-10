"use client";

import { useId, useSyncExternalStore } from "react";

import { useTheme } from "next-themes";

import type { ThemePreference } from "@/config/site";

type ThemeOption = Readonly<{
  value: ThemePreference;
  label: string;
}>;

const options: readonly ThemeOption[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

// Read the saved preference only after hydration to keep the initial markup consistent.
const subscribe = () => () => undefined;
const getSnapshot = () => true;
const getServerSnapshot = () => false;

function ThemeIcon({ theme }: { theme: ThemePreference }) {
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
  const selected: ThemePreference =
    hydrated && (theme === "light" || theme === "dark") ? theme : "system";

  return (
    <fieldset className="group relative w-11.5 min-w-0 overflow-hidden rounded-md border border-zinc-200 p-0.5 transition-[width] duration-240 ease-[cubic-bezier(0.2,0.75,0.25,1)] hover:w-56 has-focus-visible:w-56 motion-reduce:transition-none dark:border-zinc-800 pointer-coarse:focus-within:w-56">
      <legend className="sr-only">Theme</legend>
      <label
        htmlFor={`${name}-${selected}`}
        aria-hidden="true"
        onClick={(event) => event.currentTarget.control?.focus()}
        className="absolute inset-0.5 z-10 flex cursor-pointer items-center justify-center rounded-sm bg-zinc-950 text-white transition-opacity duration-120 group-hover:pointer-events-none group-hover:opacity-0 group-has-focus-visible:pointer-events-none group-has-focus-visible:opacity-0 motion-reduce:transition-none dark:bg-zinc-100 dark:text-zinc-950 pointer-coarse:group-focus-within:pointer-events-none pointer-coarse:group-focus-within:opacity-0"
      >
        <ThemeIcon theme={selected} />
      </label>
      <div
        className="pointer-events-none grid w-54.5 grid-cols-3 gap-0.5 opacity-0 transition-opacity duration-140 group-hover:pointer-events-auto group-hover:opacity-100 group-has-focus-visible:pointer-events-auto group-has-focus-visible:opacity-100 motion-reduce:transition-none pointer-coarse:group-focus-within:pointer-events-auto pointer-coarse:group-focus-within:opacity-100"
        onPointerDown={(event) => {
          // Keep the group open until the native radio click changes the selection on touch.
          if (event.pointerType === "touch") event.preventDefault();
        }}
      >
        {options.map((option) => (
          <label key={option.value} className="relative cursor-pointer">
            <input
              id={`${name}-${option.value}`}
              type="radio"
              name={name}
              value={option.value}
              checked={selected === option.value}
              onChange={() => setTheme(option.value)}
              className="peer sr-only"
            />
            <span className="flex min-h-10 items-center justify-center gap-1.5 rounded-sm px-2 font-mono text-[10px] font-medium text-zinc-600 transition-colors peer-checked:bg-zinc-950 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-current hover:bg-zinc-100 peer-checked:hover:bg-zinc-800 motion-reduce:transition-none dark:text-zinc-400 dark:peer-checked:bg-zinc-100 dark:peer-checked:text-zinc-950 dark:hover:bg-zinc-800 dark:peer-checked:hover:bg-zinc-200">
              <ThemeIcon theme={option.value} />
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
