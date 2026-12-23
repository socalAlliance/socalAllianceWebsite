// The season schedule, read from the team's public Google Sheet.
// data/schedule.json is the saved copy (npm run sync); loadWeeks() gets the live rows in the browser.
import saved from "@/data/schedule.json";

export type Kind =
  "competition" | "scrimmage" | "volunteer" | "meeting" | "season" | "team";
export type Entry = { date: string; title: string; kind: Kind }; // date is YYYY-MM-DD
export type Days = Record<string, string>; // the text of each cell in the sheet, by date

const SHEET =
  "https://docs.google.com/spreadsheets/d/1QGNHzKtRJeCw4a4P99387Tt-SpPk7h6nEsZqLmMmmkk/gviz/tq";
const FIRST_ROW = 14; // "Week 1"; every week is a row of dates, then a row of events
const DAY = 86_400_000;

export const savedDays: Days = saved.days;
export const savedOn: string = saved.savedAt.slice(0, 10);
export const firstDay: string = saved.start;
export const weekCount: number = saved.weeks;

const time = (date: string) => Date.parse(`${date}T00:00:00Z`);
const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);
export const addDays = (date: string, days: number) =>
  iso(time(date) + days * DAY);
export const lastDay = addDays(firstDay, weekCount * 7 - 1);

/** Which week of the sheet a date is in, counted from 0. */
export const weekOf = (date: string) =>
  Math.floor((time(date) - time(firstDay)) / (7 * DAY));

/** Today in California, where the events are. */
export const today = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(
    new Date(),
  );

export const formatDate = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(
    new Date(time(date)),
  );

// The sheet marks kinds of entries with color, which its data doesn't include, so they are told apart by wording.
// When the VEX U team enters a competition at a new school, add the school to COMPETITION.
const COMPETITION = /^(CSUN|CBU|MTSAC|CPSLO|CPPRC|Mid-Valley|VEX U)\b/i;
const SCRIMMAGE = /scrimm/i;
const VOLUNTEER =
  /competition|tournament|brawl|blitz|maker faire|championship|district|gauntlet|mayhem|extravaganza|tumble|regional|invitational|qualif|league/i;
const TODO =
  /^(start|select|reminder|consider|check|complete|compelete|register|registration)\b/i;

function kindOf(title: string): Kind {
  if (TODO.test(title)) return "team";
  if (/\bmeeting\b/i.test(title)) return "meeting";
  if (SCRIMMAGE.test(title)) return "scrimmage";
  if (COMPETITION.test(title)) return "competition";
  return VOLUNTEER.test(title) ? "volunteer" : "team";
}

/** What to call an entry when its title may not say. */
export const kindName: Partial<Record<Kind, string>> = {
  competition: "VEX U competition",
  scrimmage: "Scrimmage",
  volunteer: "Volunteer event",
  team: "Team to-do",
};

/** Splits one cell into its lines. Numbered lines are the team's own; the rest are holidays and season dates. */
export function readDay(date: string, text: string): Entry[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const title = line.replace(/^\d+\.\s*/, "");
      return { date, title, kind: title === line ? "season" : kindOf(title) };
    });
}

/** Every entry between two dates (both included), in order. */
export function entriesBetween(days: Days, from: string, to: string): Entry[] {
  return Object.keys(days)
    .filter((date) => date >= from && date <= to)
    .sort()
    .flatMap((date) => readDay(date, days[date]));
}

type Cell = { v?: string | number | null } | null;

async function readRange(
  range: string,
  signal?: AbortSignal,
): Promise<Cell[][]> {
  const response = await fetch(
    `${SHEET}?tqx=out:json&gid=0&headers=0&range=${range}`,
    { signal },
  );
  if (!response.ok)
    throw new Error(`Schedule sheet returned ${response.status}`);
  const text = await response.text();
  const data = JSON.parse(
    text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1),
  );
  if (data.status !== "ok") throw new Error("Schedule sheet could not be read");
  return data.table.rows.map((row: { c: Cell[] }) => row.c);
}

/** Rejects unless the date rows are where we expect them, so an added or deleted row can't put events on wrong days. */
async function checkLayout(first: number, last: number, signal?: AbortSignal) {
  const rows = await readRange(
    `A${FIRST_ROW + 2 * first}:B${FIRST_ROW + 2 * last}`,
    signal,
  );
  const dated = rows.filter(([label]) => /^Week \d+$/.test(String(label?.v)));
  const right = dated.every(([label, sunday], i) => {
    const [year, month, day] = addDays(firstDay, (first + i) * 7)
      .split("-")
      .map(Number);
    return (
      label?.v === `Week ${first + i + 1}` &&
      sunday?.v === `Date(${year},${month - 1},${day})`
    ); // the sheet counts months from 0
  });
  if (!right || dated.length !== last - first + 1)
    throw new Error("Schedule sheet has a new layout");
}

/** The live rows for some weeks of the sheet. Rejects if the sheet can't be reached or its layout has changed. */
export async function loadWeeks(
  weeks: number[],
  signal?: AbortSignal,
): Promise<Days> {
  const inSeason = weeks.filter((week) => week >= 0 && week < weekCount);
  if (!inSeason.length) return {};
  const days: Days = {};
  await Promise.all([
    checkLayout(Math.min(...inSeason), Math.max(...inSeason), signal),
    ...inSeason.map(async (week) => {
      const row = FIRST_ROW + 2 * week + 1;
      const [cells = []] = await readRange(`A${row}:H${row}`, signal);
      for (let day = 0; day < 7; day++) {
        const value = cells[day + 1]?.v;
        days[addDays(firstDay, week * 7 + day)] =
          typeof value === "string" ? value.trim() : ""; // an empty string clears a saved entry
      }
    }),
  ]);
  return days;
}
