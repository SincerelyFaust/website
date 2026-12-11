"use client";

import { useState } from "react";

import { useInterval, useMount } from "@siberiacancode/reactuse";

import { profile } from "@/config/site";

import { formatLocalTime, formatTimezoneDifference, getAge } from "../utils/dates";

type PersonalDetail = Readonly<{
  label: string;
  value: string | number;
}>;

export default function PersonalDetails() {
  const [now, setNow] = useState<Date | null>(null);
  const age = now ? getAge(now) : null;

  function updateTime(): void {
    setNow(new Date());
  }

  useMount(updateTime);
  useInterval(updateTime, 30_000);

  const details: readonly PersonalDetail[] = [
    { label: "Location", value: profile.location },
    { label: "Age", value: age ?? "—" },
    { label: "Local time · Zagreb", value: now ? formatLocalTime(now) : "—" },
    { label: "Time difference", value: now ? formatTimezoneDifference(now) : "—" },
  ];

  return (
    <dl
      className="mt-10 grid grid-cols-2 gap-x-5 gap-y-7 border-t border-border pt-7 sm:gap-x-8"
      aria-label="Personal details"
    >
      {details.map(({ label, value }) => (
        <div key={label} className="flex min-w-0 flex-col items-start gap-2">
          <dt className="text-[11px] text-muted-foreground">{label}</dt>
          <dd className="text-xs leading-normal font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
