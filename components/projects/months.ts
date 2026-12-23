// Months as YYYY-MM, and the season they have to stay inside.
import { addDays, firstDay, formatDate, lastDay } from "@/lib/schedule";

export const monthOf = (date: string) => date.slice(0, 7);
export const firstMonth = monthOf(firstDay);
export const lastMonth = monthOf(lastDay);

export const monthsLater = (month: string, count: number) => {
  const [year, number] = month.split("-").map(Number);
  return monthOf(new Date(Date.UTC(year, number - 1 + count, 1)).toISOString());
};
export const inSeason = (month: string) =>
  month >= firstMonth && month <= lastMonth;
export const nearestMonth = (month: string) =>
  month < firstMonth ? firstMonth : month > lastMonth ? lastMonth : month;

export const monthName = (month: string) =>
  formatDate(`${month}-01`, { month: "long" });
export const monthTitle = (month: string) =>
  formatDate(`${month}-01`, { month: "long", year: "numeric" });

/** The month as rows of seven dates, Sunday first, with the days of the months around it. */
export function weeksIn(month: string): string[][] {
  const first = `${month}-01`;
  const next = `${monthsLater(month, 1)}-01`;
  const weeks: string[][] = [];
  for (
    let day = addDays(first, -new Date(first).getUTCDay());
    day < next;
    day = addDays(day, 7)
  ) {
    const sunday = day;
    weeks.push([0, 1, 2, 3, 4, 5, 6].map((n) => addDays(sunday, n)));
  }
  return weeks;
}
