"use client";

import { useEffect, useState } from "react";

import { profile } from "@/config/site";

import { formatLocalTime, formatTimezoneDifference, getAge } from "../utils/dates";

export default function PersonalDetails() {
  const [now, setNow] = useState<Date | null>(null);
  const age = now ? getAge(now) : null;

  useEffect(() => {
    const updateTime = () => setNow(new Date());
    const initialTimer = window.setTimeout(updateTime, 0);
    const interval = window.setInterval(updateTime, 30_000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <dl
      className="mt-10 grid grid-cols-2 gap-x-5 gap-y-7 border-t border-zinc-200 pt-7 sm:gap-x-8 dark:border-zinc-800"
      aria-label="Personal details"
    >
      <div className="flex min-w-0 flex-col items-start gap-2">
        <dt className="text-[11px] text-zinc-500 dark:text-zinc-400">Location</dt>
        <dd className="text-xs leading-normal font-semibold">{profile.location}</dd>
      </div>
      <div className="flex min-w-0 flex-col items-start gap-2">
        <dt className="text-[11px] text-zinc-500 dark:text-zinc-400">Age</dt>
        <dd className="text-xs leading-normal font-semibold">{age ?? "—"}</dd>
      </div>
      <div className="flex min-w-0 flex-col items-start gap-2">
        <dt className="text-[11px] text-zinc-500 dark:text-zinc-400">Local time · Zagreb</dt>
        <dd className="text-xs leading-normal font-semibold">{now ? formatLocalTime(now) : "—"}</dd>
      </div>
      <div className="flex min-w-0 flex-col items-start gap-2">
        <dt className="text-[11px] text-zinc-500 dark:text-zinc-400">Time difference</dt>
        <dd className="text-xs leading-normal font-semibold">
          {now ? formatTimezoneDifference(now) : "—"}
        </dd>
      </div>
    </dl>
  );
}
