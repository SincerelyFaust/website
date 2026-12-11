import { TZDate, tzOffset } from "@date-fns/tz";
import { differenceInYears } from "date-fns";

import { profile } from "@/config/site";

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: profile.timezone,
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function getAge(now: Date): number {
  const { year, month, day } = profile.birthdate;
  return differenceInYears(
    new TZDate(now.getTime(), profile.timezone),
    new TZDate(year, month - 1, day, profile.timezone),
  );
}

export function formatLocalTime(now: Date): string {
  return timeFormatter.format(now);
}

export function formatTimezoneDifference(now: Date): string {
  const offset = tzOffset(profile.timezone, now);
  if (!Number.isFinite(offset)) return "—";
  const difference = offset + now.getTimezoneOffset();
  if (difference === 0) return "Same time as you";

  const hours = Math.floor(Math.abs(difference) / 60);
  const remainder = Math.abs(difference) % 60;
  const duration = [hours ? `${hours} hr` : "", remainder ? `${remainder} min` : ""]
    .filter(Boolean)
    .join(" ");

  return `${duration} ${difference > 0 ? "ahead of" : "behind"} you`;
}
