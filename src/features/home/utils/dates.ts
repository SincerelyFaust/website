import { profile } from "@/config/site";

const calendarFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: profile.timezone,
  calendar: "gregory",
  numberingSystem: "latn",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: profile.timezone,
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const offsetFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: profile.timezone,
  timeZoneName: "shortOffset",
  hour: "2-digit",
});

export function getAge(now: Date): number {
  const birthdate = profile.birthdate;
  const parts = calendarFormatter.formatToParts(now);
  const year = Number(parts.find((part) => part.type === "year")?.value);
  const month = Number(parts.find((part) => part.type === "month")?.value);
  const day = Number(parts.find((part) => part.type === "day")?.value);
  const beforeBirthday =
    month < birthdate.month || (month === birthdate.month && day < birthdate.day);

  return year - birthdate.year - Number(beforeBirthday);
}

export function formatLocalTime(now: Date): string {
  return timeFormatter.format(now);
}

export function formatTimezoneDifference(now: Date): string {
  const offset = offsetFormatter
    .formatToParts(now)
    .find((part) => part.type === "timeZoneName")?.value;
  const match = offset?.match(/^GMT([+-])(\d{1,2})(?::(\d{2}))?$/);
  if (!match && offset !== "GMT") return "—";

  const minutes = match
    ? (Number(match[2]) * 60 + Number(match[3] ?? 0)) * (match[1] === "-" ? -1 : 1)
    : 0;
  const difference = minutes + now.getTimezoneOffset();
  if (difference === 0) return "Same time as you";

  const hours = Math.floor(Math.abs(difference) / 60);
  const remainder = Math.abs(difference) % 60;
  const duration = [hours ? `${hours} hr` : "", remainder ? `${remainder} min` : ""]
    .filter(Boolean)
    .join(" ");

  return `${duration} ${difference > 0 ? "ahead of" : "behind"} you`;
}
