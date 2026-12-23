"use client";

import { useEffect, useRef, useState } from "react";
import { Left, Right } from "@/components/icons";
import {
  addDays,
  type Days,
  type Entry,
  entriesBetween,
  firstDay,
  formatDate,
  loadWeeks,
  savedDays,
  savedOn,
  today,
  weekCount,
  weekOf,
} from "@/lib/schedule";
import styles from "./Calendar.module.css";
import { Agenda, MonthGrid } from "./Month";
import {
  inSeason,
  monthOf,
  monthsLater,
  monthTitle,
  nearestMonth,
  weeksIn,
} from "./months";

const PAUSE = 250; // skips the months someone only pages past
const PATIENCE = 12_000;

const live: Days = {}; // rows already fetched from the sheet on this visit

export function Calendar() {
  const [month, setMonth] = useState(nearestMonth(monthOf(savedOn)));
  const [now, setNow] = useState<string>(); // unknown until the page runs in the browser
  const [days, setDays] = useState(savedDays);
  const [failed, setFailed] = useState(false);
  const [team, setTeam] = useState(false);
  const [spoken, setSpoken] = useState("");
  const [turn, setTurn] = useState<"earlier" | "later">(); // which way the last change went, unset until there is one
  const root = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const shownIn = (which: string): Entry[] =>
    entriesBetween(days, `${which}-01`, `${which}-31`).filter(
      ({ kind }) => team || kind !== "team",
    );
  const empty = shownIn(month).length === 0;

  const go = (to: string) => {
    const count = shownIn(to).length;
    if (to !== month) setTurn(to < month ? "earlier" : "later");
    setMonth(to);
    setSpoken(
      `${monthTitle(to)}, ${count === 0 ? "nothing scheduled" : count === 1 ? "1 entry" : `${count} entries`}`,
    );
  };

  useEffect(() => {
    const date = today();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Start with the exported month for hydration, then read the visitor clock.
    setNow(date);
    setMonth(nearestMonth(monthOf(date)));
  }, []);

  // Swap in the live rows for the month on screen. The saved copy stays until they arrive, or if they never do.
  useEffect(() => {
    if (!now) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore cached weeks from earlier visits before fetching missing rows.
    setDays({ ...savedDays, ...live });
    const missing = weeksIn(month)
      .map(([sunday]) => weekOf(sunday))
      .filter(
        (week) =>
          week >= 0 &&
          week < weekCount &&
          !(addDays(firstDay, week * 7) in live),
      );
    if (!missing.length) return setFailed(false);

    const abort = new AbortController();
    const giveUp = () => {
      abort.abort();
      setFailed(true);
    };
    const start = setTimeout(() => {
      loadWeeks(missing, abort.signal)
        .then(
          (rows) => {
            if (abort.signal.aborted) return;
            Object.assign(live, rows);
            setDays({ ...savedDays, ...live });
            setFailed(false);
          },
          () => abort.signal.aborted || giveUp(),
        )
        .finally(() => clearTimeout(late));
    }, PAUSE);
    const late = setTimeout(giveUp, PATIENCE);
    return () => {
      clearTimeout(start);
      clearTimeout(late);
      abort.abort();
    };
  }, [month, now]);

  const showToday = () => {
    if (!now || !inSeason(monthOf(now))) return;
    go(monthOf(now));
    requestAnimationFrame(() => {
      const marks =
        root.current?.querySelectorAll('[aria-current="date"]') ?? [];
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      [...marks]
        .find((mark) => mark.getClientRects().length)
        ?.scrollIntoView({
          block: "nearest",
          behavior: still ? "auto" : "smooth",
        });
    });
  };

  return (
    <div className={styles.calendar} ref={root}>
      <div className={styles.head}>
        <h2 id="calendar-title" data-reveal="rise">
          Calendar
        </h2>
        <div className={styles.pager} role="group" aria-label="Choose a month">
          <Step month={monthsLater(month, -1)} direction="Previous" go={go} />
          <button
            type="button"
            className="button soft"
            aria-disabled={!!now && !inSeason(monthOf(now))}
            onClick={showToday}
          >
            Today
          </button>
          <Step month={monthsLater(month, 1)} direction="Next" go={go} />
        </div>
      </div>
      <h3
        className={styles.month}
        id="calendar-month"
        ref={heading}
        tabIndex={-1}
      >
        {monthTitle(month)}
      </h3>
      <p className="hidden-text" role="status">
        {spoken}
      </p>

      <div className={styles.key}>
        <ul role="list" aria-label="Key">
          <li>
            <i className={styles.competition} />
            VEX U competitions
          </li>
          <li>
            <i className={styles.scrimmage} />
            Scrimmages
          </li>
          <li>
            <i className={styles.volunteer} />
            Volunteer events
          </li>
          <li>
            <i className={styles.meeting} />
            Meetings
          </li>
          {team && (
            <li>
              <i className={styles.team} />
              Team to-dos
            </li>
          )}
        </ul>
        <label className={styles.toggle}>
          <input
            type="checkbox"
            checked={team}
            onChange={(event) => setTeam(event.target.checked)}
          />
          Show team to-dos
        </label>
      </div>

      {empty && (
        <Empty
          month={month}
          has={(which) => shownIn(which).length > 0}
          go={(to) => {
            go(to);
            heading.current?.focus({ preventScroll: true });
          }}
        />
      )}
      <div key={month} className={turn && styles[turn]}>
        <MonthGrid month={month} days={days} now={now} team={team} />
        <Agenda month={month} days={days} now={now} team={team} />
      </div>

      <p className={styles.saved} role="status">
        {failed &&
          `Showing the schedule saved on ${formatDate(savedOn, { month: "long", day: "numeric", year: "numeric" })}.`}
      </p>
    </div>
  );
}

type Go = (month: string) => void;

/** A button to the month before or after. At the end of the season it stays focusable but does nothing. */
function Step({
  month,
  direction,
  go,
}: {
  month: string;
  direction: "Previous" | "Next";
  go: Go;
}) {
  const off = !inSeason(month);
  const name = formatDate(`${month}-01`, { month: "short" });
  return (
    <button
      type="button"
      className="button soft"
      aria-disabled={off}
      aria-label={`${name} ${month.slice(0, 4)}, ${direction.toLowerCase()} month`}
      onClick={() => off || go(month)}
    >
      {direction === "Previous" && <Left />}
      {name}
      {direction === "Next" && <Right />}
    </button>
  );
}

function Empty({
  month,
  has,
  go,
}: {
  month: string;
  has: (month: string) => boolean;
  go: Go;
}) {
  const find = (step: 1 | -1) => {
    let other = monthsLater(month, step);
    while (inSeason(other) && !has(other)) other = monthsLater(other, step);
    return inSeason(other) ? other : undefined;
  };
  const other = find(1) ?? find(-1);
  return (
    <div className={styles.empty}>
      <p>No events, meetings or season dates in {monthTitle(month)}.</p>
      {other && (
        <button type="button" className="button" onClick={() => go(other)}>
          Go to {monthTitle(other)}
        </button>
      )}
    </div>
  );
}
