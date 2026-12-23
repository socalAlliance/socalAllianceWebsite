// The values feed omits rich-text links. Day Inputs puts each linked title beside its date.
const sheet =
  "https://docs.google.com/spreadsheets/d/1QGNHzKtRJeCw4a4P99387Tt-SpPk7h6nEsZqLmMmmkk/htmlview/sheet?headers=true&gid=1979459799";
export function parseLinks(html) {
  const links = {};
  if (!html.includes("1979459799R")) throw Error("Day Inputs unavailable");
  for (const row of html.split("</tr>")) {
    const cells = Array.from(
      row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi),
      (m) => m[1],
    );
    for (const [i, cell] of cells.entries()) {
      const match = cell.match(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i);
      const date = cells[i + 1]
        ?.replace(/<[^>]*>/g, "")
        .trim()
        .match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
      if (!match || !date) continue;
      const source = new URL(match[1].replaceAll("&amp;", "&"), sheet);
      const target = new URL(
        source.hostname === "www.google.com"
          ? source.searchParams.get("q") || source.href
          : source.href,
      );
      if (target.origin !== "https://events.vex.com") continue;
      const title = match[2]
        .replace(/<[^>]*>/g, "")
        .replaceAll("&amp;", "&")
        .replaceAll("&#39;", "'")
        .trim();
      links[
        date[3] +
          "-" +
          date[1].padStart(2, "0") +
          "-" +
          date[2].padStart(2, "0") +
          "|" +
          title
      ] = target.href;
    }
  }
  if (!Object.keys(links).length) throw Error("No event links found");
  return links;
}
export async function fetchLinks() {
  const response = await fetch(sheet, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw Error("Could not load Day Inputs");
  return parseLinks(await response.text());
}
