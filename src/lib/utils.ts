import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(d: Date | string, locale = "sl-SI") {
  const date = typeof d === "string" ? new Date(d) : d;
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export function formatDateTime(d: Date | string, locale = "sl-SI") {
  const date = typeof d === "string" ? new Date(d) : d;
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

/** "176:00" given a number of hours. Negative balances use a leading "-". */
export function formatHoursMinutes(decimalHours: number) {
  const sign = decimalHours < 0 ? "-" : "";
  const total = Math.abs(decimalHours);
  const h = Math.floor(total);
  const m = Math.round((total - h) * 60);
  return `${sign}${h}:${m.toString().padStart(2, "0")}`;
}
