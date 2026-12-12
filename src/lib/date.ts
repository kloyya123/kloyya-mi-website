// The product visuals use a fixed operating scenario so dates stay consistent
// across the dashboard, workflow and pricing surfaces.
export const SCENARIO_TODAY = new Date(2026, 11, 11); // Friday, 11 December 2026
export const SCENARIO_BOOKING = new Date(2026, 11, 18); // Friday, 18 December 2026

const dayMonthFormatter = new Intl.DateTimeFormat("en-AU", {
  day: "numeric",
  month: "short",
});

const dayMonthYearFormatter = new Intl.DateTimeFormat("en-AU", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

const monthYearFormatter = new Intl.DateTimeFormat("en-AU", {
  month: "long",
  year: "numeric",
});

const fullDateFormatter = new Intl.DateTimeFormat("en-AU", {
  weekday: "short",
  day: "numeric",
  month: "short",
});

export function addDays(base: Date, days: number): Date {
  const next = new Date(base);
  next.setDate(next.getDate() + days);
  return next;
}

export function dateFromToday(offset: number): Date {
  return addDays(SCENARIO_TODAY, offset);
}

export function formatDayMonth(date: Date): string {
  return dayMonthFormatter.format(date);
}

export function formatDayMonthYear(date: Date): string {
  return dayMonthYearFormatter.format(date);
}

export function formatMonthYear(date: Date): string {
  return monthYearFormatter.format(date);
}

export function formatFullDate(date: Date): string {
  return fullDateFormatter.format(date);
}

export function getWeekDates(base = SCENARIO_TODAY): Array<{ label: string; date: Date }> {
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const monday = new Date(base);
  const shift = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - shift);

  return labels.map((label, index) => ({ label, date: addDays(monday, index) }));
}

export function getUpcomingWeekday(target: number, base = SCENARIO_TODAY): Date {
  const date = new Date(base);
  const difference = (target - date.getDay() + 7) % 7;
  date.setDate(date.getDate() + difference);
  return date;
}
