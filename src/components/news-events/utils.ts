/**
 * Utility functions for News & Events formatting in Indian Standard Time (IST).
 */

const TIMEZONE = "Asia/Kolkata";

export interface EventDateParts {
  day: string;
  monthShort: string;
  monthFull: string;
  year: string;
  dayOfWeek: string;
  formattedDate: string;
}

/**
 * Extracts localized date components in IST for date badges and cards.
 */
export function getEventDateParts(isoString: string): EventDateParts {
  const date = new Date(isoString);

  const day = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    timeZone: TIMEZONE,
  }).format(date);

  const monthShort = new Intl.DateTimeFormat("en-IN", {
    month: "short",
    timeZone: TIMEZONE,
  }).format(date).toUpperCase();

  const monthFull = new Intl.DateTimeFormat("en-IN", {
    month: "long",
    timeZone: TIMEZONE,
  }).format(date);

  const year = new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    timeZone: TIMEZONE,
  }).format(date);

  const dayOfWeek = new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    timeZone: TIMEZONE,
  }).format(date);

  const formattedDate = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeZone: TIMEZONE,
  }).format(date);

  return { day, monthShort, monthFull, year, dayOfWeek, formattedDate };
}

/**
 * Formats start and end times cleanly in IST, handling same-day and multi-day spans.
 */
export function formatEventSchedule(startStr: string, endStr: string): string {
  const startDate = new Date(startStr);
  const endDate = new Date(endStr);

  const timeFormatter = new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: TIMEZONE,
  });

  const dateFormatter = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: TIMEZONE,
  });

  const startTime = timeFormatter.format(startDate);
  const endTime = timeFormatter.format(endDate);
  const startDateText = dateFormatter.format(startDate);
  const endDateText = dateFormatter.format(endDate);

  if (startDateText === endDateText) {
    return `${startTime} – ${endTime} IST`;
  }

  return `${startDateText}, ${startTime} – ${endDateText}, ${endTime} IST`;
}

/**
 * Formats a single event timestamp in IST (medium date + short time).
 */
export function formatEventDateTime(value: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: TIMEZONE,
  }).format(new Date(value));
}

/**
 * Checks whether an event is currently happening right now.
 */
export function isEventOngoing(startStr: string, endStr: string): boolean {
  const now = Date.now();
  const start = Date.parse(startStr);
  const end = Date.parse(endStr);
  return !Number.isNaN(start) && !Number.isNaN(end) && now >= start && now <= end;
}

/**
 * Validates whether an event registration URL is safe and navigable.
 */
export function isValidRegistrationUrl(url?: string): boolean {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}
