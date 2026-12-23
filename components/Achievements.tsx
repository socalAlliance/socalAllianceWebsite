"use client";
import { useState, useEffect } from "react";
import saved from "@/data/awards.json";
import { loadAwards } from "@/lib/awards.mjs";
import { OutLink } from "./OutLink";
import { Count } from "./Count";
import s from "./Achievements.module.css";
function useAwards() {
  const [data, setData] = useState(saved);
  const [status, setStatus] = useState("Checking for updates…");
  useEffect(() => {
    let active = true;
    loadAwards().then(
      (result) => {
        if (active) {
          setData(result);
          setStatus("Updated from Alliance Summary and Events");
        }
      },
      () => {
        if (active) setStatus("Showing saved results");
      },
    );
    return () => {
      active = false;
    };
  }, []);
  return { data, status };
}
export function AwardFact() {
  const { data } = useAwards();
  return (
    <div>
      <dt>
        <a href="/ourteam/#achievements">awards earned ↗</a>
      </dt>
      <dd>
        <Count key={data.total} to={data.total} unit="" />
      </dd>
    </div>
  );
}
type Group = { name: string; count: number };
function compare(order: string) {
  return (a: Group, b: Group) => {
    const byName = a.name.localeCompare(b.name, "en", { numeric: true });
    if (order === "az") return byName;
    if (order === "za") return -byName;
    return (
      (order === "least" ? a.count - b.count : b.count - a.count) || byName
    );
  };
}
function Filters({
  section,
  seasons,
  value,
  change,
  order,
  sort,
  events = false,
}: {
  section: string;
  seasons: Group[];
  value: string;
  change: (v: string) => void;
  order: string;
  sort: (v: string) => void;
  events?: boolean;
}) {
  return (
    <div className={s.controls}>
      <label>
        Season
        <select
          aria-label={section + " season"}
          value={value}
          onChange={(e) => change(e.target.value)}
        >
          <option value="">All Seasons</option>
          {seasons.map((r) => (
            <option key={r.name}>{r.name}</option>
          ))}
        </select>
      </label>
      <label>
        Sort By
        <select
          aria-label={section + " sort"}
          value={order}
          onChange={(e) => sort(e.target.value)}
        >
          {events ? (
            <>
              <option value="new">Newest first</option>
              <option value="old">Oldest first</option>
            </>
          ) : (
            <>
              <option value="most">Most Awards</option>
              <option value="least">Fewest Awards</option>
              {section === "Award Breakdown" &&
                categories.map((kind) => (
                  <optgroup key={kind} label={kind}>
                    <option value={"most:" + kind}>Most {kind} Awards</option>
                    <option value={"least:" + kind}>
                      Fewest {kind} Awards
                    </option>
                  </optgroup>
                ))}
              <option value="az">
                {section === "Team Results" ? "Team Number" : "Award Name"} ↑
              </option>
              <option value="za">
                {section === "Team Results" ? "Team Number" : "Award Name"} ↓
              </option>
            </>
          )}
        </select>
      </label>
    </div>
  );
}
const categories = ["Worlds", "Signature", "Regional"] as const;
type AwardRow = Group & { byKind: Map<string, number> };
function compareAwards(order: string) {
  const [direction, kind] = order.split(":");
  if (!kind) return compare(order);
  return (a: AwardRow, b: AwardRow) => {
    const delta = (a.byKind.get(kind) ?? 0) - (b.byKind.get(kind) ?? 0);
    return (
      (direction === "least" ? delta : -delta) ||
      a.name.localeCompare(b.name, "en")
    );
  };
}
function Breakdown({ items }: { items: AwardRow[] }) {
  return (
    <ul className={s.list}>
      {items.map((r) => (
        <li className={s.awardRow} key={r.name}>
          <span>{r.name}</span>
          <strong>{r.count}</strong>
          <div className={s.subcounts}>
            {categories.map((kind) => {
              const count = r.byKind.get(kind);
              return count ? (
                <span key={kind} data-kind={kind}>
                  {kind} ({count})
                </span>
              ) : null;
            })}
          </div>
        </li>
      ))}
    </ul>
  );
}
export function Achievements() {
  const { data: d, status } = useAwards();
  const [choice, setGlobal] = useState("");
  const [awardSeason, setAwardSeason] = useState("");
  const [teamSeason, setTeamSeason] = useState("");
  const [awardOrder, setAwardOrder] = useState("most");
  const [teamOrder, setTeamOrder] = useState("most");
  const [dateOrder, setDateOrder] = useState("new");
  function setChoice(value: string) {
    setGlobal(value);
    setAwardSeason(value);
    setTeamSeason(value);
  }
  const [query, setQuery] = useState("");
  const season = d.seasons.find((r) => r.name === choice);
  const groups = season?.programs ?? d.programs;
  const total = season?.count ?? d.total;

  const rows = d.records.filter((r) => !season || r.season === season.name);
  const counts = new Map<string, number>();
  const awardCounts = new Map<string, AwardRow>();
  for (const r of d.records) {
    if (!teamSeason || r.season === teamSeason)
      counts.set(r.team, (counts.get(r.team) ?? 0) + r.awards.length);
    if (!awardSeason || r.season === awardSeason)
      for (const award of r.awards) {
        const row = awardCounts.get(award) ?? {
          name: award,
          count: 0,
          byKind: new Map<string, number>(),
        };
        row.count++;
        row.byKind.set(r.kind, (row.byKind.get(r.kind) ?? 0) + 1);
        awardCounts.set(award, row);
      }
  }
  const awards = Array.from(awardCounts.values());
  const search = query.trim().toUpperCase();
  const teams = Array.from(counts, ([name, count]) => ({ name, count }))
    .filter((t) => t.name.includes(search))
    .sort(compare(teamOrder));
  const exact = teams.find((t) => t.name === search);
  const history = d.seasons
    .slice()
    .reverse()
    .map(({ name }) => {
      const events = d.records
        .filter((r) => !teamSeason || r.season === teamSeason)
        .filter((r) => r.team === search && r.season === name)
        .sort(
          (a, b) =>
            (dateOrder === "new" ? 1 : -1) * b.date.localeCompare(a.date),
        );
      return {
        name,
        events: events.filter((r) => r.awards.length),
        present: events.length > 0,
        count: events.reduce((sum, r) => sum + r.awards.length, 0),
      };
    })
    .filter((r) => r.present);
  if (dateOrder === "old") history.reverse();
  const max = Math.max(1, ...d.seasons.map((x) => x.count));
  let end = 0;
  const shades = [
    "var(--yellow)",
    "var(--orange)",
    "var(--pink)",
    "var(--quiet)",
  ];
  const gradient = groups
    .map(({ count }, i) => {
      const start = end;
      end += (100 * count) / (total || 1);
      return shades[i % 4] + " " + start + "% " + end + "%";
    })
    .join(",");
  const excellence = {
    count: rows.reduce(
      (sum, r) => sum + r.awards.filter((a) => a === "Excellence Award").length,
      0,
    ),
  };
  return (
    <section
      id="achievements"
      className={"wrap " + s.root}
      aria-labelledby="awards-title"
    >
      <div className={s.head}>
        <h2 id="awards-title">Our Achievements</h2>
        <small>{status}</small>
      </div>
      <label className={s.filter}>
        Season{" "}
        <select
          aria-label="Filter achievements by season"
          value={season?.name ?? ""}
          onChange={(e) => setChoice(e.target.value)}
        >
          <option value="">All Seasons</option>
          {d.seasons.map((r) => (
            <option key={r.name}>{r.name}</option>
          ))}
        </select>
      </label>
      <div className={s.facts}>
        {[
          { name: "Total Awards", count: total },
          { name: "Excellence Awards", count: excellence?.count ?? 0 },
          ...d.events.map((e) => ({
            count: rows.reduce(
              (sum, r) => sum + (r.kind === e.name ? r.awards.length : 0),
              0,
            ),
            name: e.name + " Awards",
          })),
        ].map((x) => (
          <div key={x.name}>
            <strong>{x.count}</strong>
            {x.name}
          </div>
        ))}
      </div>
      <div className={s.panels}>
        <article>
          <h3>Awards by season</h3>
          {d.seasons.map((r) => (
            <button
              key={r.name}
              aria-pressed={r === season}
              onClick={() => setChoice(r === season ? "" : r.name)}
            >
              <span>{r.name}</span>
              <b>{r.count}</b>
              <i style={{ width: (r.count / max) * 100 + "%" }} />
            </button>
          ))}
        </article>
        <article>
          <div className={s.head}>
            <h3>By program</h3>
          </div>
          <div aria-live="polite">
            <div className={s.split}>
              <div
                className={s.ring}
                style={{
                  background: total
                    ? "conic-gradient(" + gradient + ")"
                    : "var(--line)",
                }}
              >
                <strong>{total}</strong>
              </div>
              <div>
                {groups.map((g, i) => (
                  <p key={g.name}>
                    <i style={{ background: shades[i % 4] }} />
                    {g.name} <b>{g.count}</b>
                  </p>
                ))}
              </div>
            </div>
            {season ? (
              <p>
                {season.winners} of {season.teams} teams earned awards ·{" "}
                {season.teams ? (total / season.teams).toFixed(2) : "0"} awards
                per team
              </p>
            ) : (
              <p>Select a season to see team results and the program split.</p>
            )}
          </div>
        </article>
      </div>
      <details>
        <summary>Award Breakdown · {awardSeason || "All Seasons"}</summary>
        <Filters
          section="Award Breakdown"
          seasons={d.seasons}
          value={awardSeason}
          change={setAwardSeason}
          order={awardOrder}
          sort={setAwardOrder}
        />
        {awards.length ? (
          <Breakdown items={awards.sort(compareAwards(awardOrder))} />
        ) : (
          <p>No awards recorded.</p>
        )}
      </details>
      <details>
        <summary>Team Results · {teamSeason || "All Seasons"}</summary>
        <Filters
          section="Team Results"
          seasons={d.seasons}
          value={teamSeason}
          change={setTeamSeason}
          events={!!exact}
          order={exact ? dateOrder : teamOrder}
          sort={exact ? setDateOrder : setTeamOrder}
        />
        <div className={s.search}>
          <input
            type="search"
            placeholder="Search team number"
            aria-label="Search team number"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button type="button" onClick={() => setQuery("")}>
              Clear search
            </button>
          )}
        </div>
        {exact ? (
          <div className={s.history}>
            <h3>
              {exact.name} · {exact.count}{" "}
              {exact.count === 1 ? "award" : "awards"}
            </h3>
            {history.map((h) => (
              <section key={h.name}>
                <h4>
                  {h.name}
                  <span>
                    {h.count} {h.count === 1 ? "award" : "awards"}
                  </span>
                </h4>
                {!h.count && <p>No awards recorded.</p>}
                {h.events.map((r, i) => (
                  <div className={s.event} key={i}>
                    <div>
                      {r.date && (
                        <time dateTime={r.date}>
                          {new Date(r.date).toLocaleDateString("en-US", {
                            timeZone: "UTC",
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </time>
                      )}
                      <strong>
                        {r.href ? (
                          <OutLink className={s.eventLink} href={r.href}>
                            {r.event} <span aria-hidden="true">↗</span>
                          </OutLink>
                        ) : (
                          r.event
                        )}
                      </strong>
                    </div>
                    <ul>
                      {r.awards.map((a, j) => (
                        <li key={j}>{a}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>
            ))}
          </div>
        ) : teams.length ? (
          <ul className={s.list}>
            {teams.map((t) => (
              <li key={t.name}>
                <button
                  className={s.team}
                  type="button"
                  onClick={() => setQuery(t.name)}
                >
                  {t.name}
                  <strong>{t.count} ›</strong>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p role="status">
            {teamSeason && d.teams.some((t) => t.name === search)
              ? "No entry for this team in the selected season. Select All Seasons to see its history."
              : "No matching teams."}
          </p>
        )}
      </details>
    </section>
  );
}
