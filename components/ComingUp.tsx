"use client";

import { CompetitionLink } from "./CompetitionLink";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  addDays,
  type Entry,
  entriesBetween,
  formatDate,
  kindName,
  loadWeeks,
  savedDays,
  savedOn,
  today,
  weekOf,
} from "@/lib/schedule";
import styles from "./ComingUp.module.css";

/** The next three days with a competition, event or meeting in the season schedule. */
export function ComingUp() {
  const [from, setFrom] = useState(savedOn);
  const [days, setDays] = useState(savedDays);

  useEffect(() => {
    const now = today();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Hydrate with the exported date before reading the visitor clock.
    setFrom(now);
    const abort = new AbortController();
    const week = weekOf(now);
    loadWeeks(
      [0, 1, 2, 3, 4, 5].map((n) => week + n),
      abort.signal,
    ).then(
      (live) => setDays((old) => ({ ...old, ...live })),
      () => {}, // the saved copy stays on screen
    );
    return () => abort.abort();
  }, []);

  const byDate = new Map<string, Entry[]>();
  for (const entry of entriesBetween(days, from, addDays(from, 365))) {
    if (entry.kind !== "season" && entry.kind !== "team")
      byDate.set(entry.date, [...(byDate.get(entry.date) ?? []), entry]);
  }
  const next = [...byDate].slice(0, 3);
  if (!next.length) return null;

  return (
    <section aria-labelledby="coming-up">
      <h2 id="coming-up" data-reveal="rise">
        Coming up
      </h2>
      <ol className={styles.list} role="list" data-reveal="rise">
        {next.map(([date, entries]) => (
          <li className={styles.item} key={date}>
            <time dateTime={date}>
              {formatDate(date, {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </time>
            <div>
              {entries.map(({ title, kind }) => (
                <p key={title}>
                  {kind === "competition" ? (
                    <CompetitionLink date={date} title={title}>
                      {title}
                    </CompetitionLink>
                  ) : (
                    title
                  )}
                  {kindName[kind] && <span>{kindName[kind]}</span>}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <Link className="link" href="/projects/#calendar">
        See the full calendar
      </Link>
    </section>
  );
}
