// Opening hours in minutes from midnight, Istanbul time. `close` is after midnight of the next day.
export type DayHours = { open: number; close: number };

const h = (hours: number, minutes = 0) => hours * 60 + minutes;

// Index 0 = Sunday.
export const WEEK: readonly [DayHours, DayHours, DayHours, DayHours, DayHours, DayHours, DayHours] =
  [
    { open: h(12), close: h(1, 30) }, // Sunday
    { open: h(12), close: h(1, 30) }, // Monday
    { open: h(10), close: h(1, 30) }, // Tuesday
    { open: h(10, 20), close: h(2) }, // Wednesday
    { open: h(10, 20), close: h(2) }, // Thursday
    { open: h(10), close: h(2) }, // Friday
    { open: h(10), close: h(2) }, // Saturday
  ];

const DAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export function istanbulNow(date: Date): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Istanbul",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    day: DAY_INDEX[get("weekday")] ?? 0,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

export type OpenStatus =
  { isOpen: true; closesAt: number; day: number } | { isOpen: false; opensAt: number; day: number };

export function getOpenStatus(date: Date): OpenStatus {
  const { day, minutes } = istanbulNow(date);
  const yesterday = WEEK[(day + 6) % 7] ?? WEEK[0];
  const today = WEEK[day] ?? WEEK[0];
  // Still inside last night's session (after midnight, before closing).
  if (minutes < yesterday.close) return { isOpen: true, closesAt: yesterday.close, day };
  if (minutes >= today.open) return { isOpen: true, closesAt: today.close, day };
  return { isOpen: false, opensAt: today.open, day };
}

export function formatTime(minutes: number, twelveHour: boolean): string {
  const hh = Math.floor(minutes / 60) % 24;
  const mm = String(minutes % 60).padStart(2, "0");
  if (!twelveHour) return `${String(hh).padStart(2, "0")}:${mm}`;
  const suffix = hh >= 12 ? "PM" : "AM";
  return `${hh % 12 === 0 ? 12 : hh % 12}:${mm} ${suffix}`;
}
