import links from "../data/event-links.json" with { type: "json" };
function eventLink(code) {
  if (!/^(?:VE|RE)-[A-Z0-9]+-\d{2}-[A-Z0-9]+$/.test(code)) return "";
  if (Object.hasOwn(links, code)) return String(links[code]);
  const path = code.startsWith("VE-")
    ? "robot-competitions/vex-robotics-competition/"
    : "";
  return "https://events.vex.com/" + path + code + ".html";
}
export const url =
  "https://docs.google.com/spreadsheets/d/1EBnOmjJ07iP5lbqMJ-C9f4iMO8vdVFfg-YrpUXZ1-v0/gviz/tq?tqx=out:json&sheet=Alliance%20Summary&headers=0&range=A1:V";
export function parseAwards(text) {
  const rows = JSON.parse(
    text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1),
  ).table.rows.map((row) => row.c.map((cell) => cell?.v));
  function number(n) {
    if (!Number.isSafeInteger(n) || n < 0) throw Error("Invalid award count");
    return Number(n);
  }
  if (
    rows[1][0] !== "Season" ||
    rows[1][16] !== "Team" ||
    rows[1][19] !== "Program"
  )
    throw Error("Summary layout changed");
  const data = rows.slice(2);
  const split = data.findIndex((row) => row[12] === "Award breakdown");
  function list(col, range = data) {
    return range
      .filter((row) => row[col] != null && row[col] !== "")
      .map((row) => ({
        name: String(row[col]).trim(),
        count: number(row[col + 1]),
      }));
  }
  const total = number(data[0][13]);
  const events = list(12, data.slice(1, split)),
    awards = list(12, data.slice(split + 1)),
    teams = list(16),
    programs = list(19);
  const seasons = data
    .filter((row) => row[0])
    .map((row) => ({
      name: String(row[0]),
      count: number(row[1]),
      teams: number(row[2]),
      winners: number(row[4]),
      programs: [6, 8, 10].map((c, i) => ({
        name: ["V5RC - HS", "V5RC - MS", "VEX U"][i],
        count: number(row[c]),
      })),
    }));
  if (
    split < 1 ||
    data[0][12] !== "All awards" ||
    [awards, teams, programs, seasons].some(
      (group) =>
        !group.length || group.reduce((s, r) => s + r.count, 0) !== total,
    )
  )
    throw Error("Incomplete summary");
  return { total, seasons, programs, teams, events, awards };
}
export const eventUrl =
  url.split("&sheet=")[0] + "&sheet=Events&headers=0&range=A5:M";
export function combine(summary, text) {
  const rows = JSON.parse(
    text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1),
  ).table.rows;
  const records = rows
    .filter(({ c }) => c[0]?.v && c[4]?.v)
    .map(({ c }) => {
      const value = (i) => String(c[i]?.v ?? "").trim();
      const match = value(1).match(/^Date\((\d+),(\d+),(\d+)\)/);
      const date = match
        ? new Date(Date.UTC(+match[1], +match[2], +match[3]))
            .toISOString()
            .slice(0, 10)
        : "";
      return {
        season: value(0),
        team: value(4).toUpperCase(),
        date,
        event: value(2) || value(3) || "Event not listed",
        href: eventLink(value(3)),
        kind: value(6),
        awards: [7, 8, 9, 10, 11, 12].map(value).filter(Boolean),
      };
    });
  const wins = records.flatMap((r) =>
    r.awards.map((award) => ({ ...r, award })),
  );
  for (const [key, group] of [
    ["season", summary.seasons],
    ["team", summary.teams],
    ["award", summary.awards],
    ["kind", summary.events],
  ]) {
    if (
      wins.length !== summary.total ||
      group.some(
        (g) => wins.filter((r) => r[key] === g.name).length !== g.count,
      )
    )
      throw Error("Event and summary totals differ");
  }
  for (const season of summary.seasons)
    if (
      new Set(
        records.filter((r) => r.season === season.name).map((r) => r.team),
      ).size !== season.teams
    )
      throw Error("Season team totals differ");
  return { ...summary, records };
}
async function get(address) {
  const response = await fetch(address, {
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw Error("Sheet unavailable");
  return response.text();
}
export async function loadAwards() {
  const [summary, events] = await Promise.all([get(url), get(eventUrl)]);
  return combine(parseAwards(summary), events);
}
