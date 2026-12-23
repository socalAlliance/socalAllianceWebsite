import "./sync-awards.mjs";
// Saves a copy of the newsletter feed and the season schedule into data/.
// The site shows these copies straight away, then loads the live versions in the browser.
// Run with: npm run sync
import { writeFile } from "node:fs/promises";

const FEED = "https://socalalliance.org/api/announcements";
const SHEET =
  "https://docs.google.com/spreadsheets/d/1QGNHzKtRJeCw4a4P99387Tt-SpPk7h6nEsZqLmMmmkk/gviz/tq";
const FIRST_ROW = 14; // "Week 1" in the sheet; each week is a row of dates, then a row of events

const get = async (url) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r;
};
const table = async (range) => {
  const text = await (
    await get(`${SHEET}?tqx=out:json&gid=0&headers=0&range=${range}`)
  ).text();
  return (
    JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1)).table
      ?.rows ?? []
  );
};

const savedAt = new Date().toISOString();
const archive = new Map();
let before = "";
do {
  const page = await get(FEED + (before ? "?before=" + before : ""));
  for (const post of await page.json()) archive.set(post.id, post);
  const next = page.headers.get("X-Next-Before") || "";
  if (
    next &&
    (!/^\d+$/.test(next) || (before && BigInt(next) >= BigInt(before)))
  )
    throw Error("Invalid newsletter cursor");
  before = next;
} while (before);
const posts = [...archive.values()];
await writeFile(
  "data/announcements.json",
  JSON.stringify({ savedAt, posts }, null, 2) + "\n",
);
console.log(`${posts.length} newsletter posts saved`);

const weeks = (await table(`A${FIRST_ROW}:H200`)).filter((r) =>
  /^Week \d+$/.test(r.c?.[0]?.v ?? ""),
);
const start = weeks[0].c[1].v.match(/\d+/g).map(Number); // Date(2026,4,3): months count from 0
const days = {};
const queue = weeks.map((_, i) => i);
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (queue.length) {
      const i = queue.shift();
      const row = (
        await table(`A${FIRST_ROW + 2 * i + 1}:H${FIRST_ROW + 2 * i + 1}`)
      )[0];
      for (let d = 0; d < 7; d++) {
        const text = row?.c?.[d + 1]?.v;
        if (typeof text !== "string" || !text.trim()) continue;
        days[
          new Date(Date.UTC(start[0], start[1], start[2] + 7 * i + d))
            .toISOString()
            .slice(0, 10)
        ] = text.trim();
      }
    }
  }),
);
const sorted = Object.fromEntries(Object.entries(days).sort());
await writeFile(
  "data/schedule.json",
  JSON.stringify(
    {
      savedAt,
      start: new Date(Date.UTC(...start)).toISOString().slice(0, 10),
      weeks: weeks.length,
      days: sorted,
    },
    null,
    2,
  ) + "\n",
);
console.log(
  `${Object.keys(sorted).length} days with events saved from ${weeks.length} weeks`,
);
