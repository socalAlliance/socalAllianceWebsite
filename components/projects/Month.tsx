import { CompetitionLink } from "../CompetitionLink";
import {
  type Days,
  type Entry,
  formatDate,
  kindName,
  readDay,
} from "@/lib/schedule";
import styles from "./Calendar.module.css";
import { monthOf, weeksIn } from "./months";

type Props = { month: string; days: Days; now?: string; team: boolean };

const order = [
  "season",
  "competition",
  "scrimmage",
  "volunteer",
  "meeting",
  "team",
];
const weekdays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const entriesOn = (date: string, { days, team }: Props): Entry[] =>
  readDay(date, days[date] ?? "")
    .filter(({ kind }) => team || kind !== "team")
    .sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));

// Curly apostrophes, and no line break inside "Day 2" or "7:00 PM".
const typeset = (title: string) =>
  title.replace(/'/g, "’").replace(/ (?=\d+\b(?!:)|[AP]M\b)/g, "\u00a0");

/** The boxes tell kinds apart by eye; the hidden words do the same for screen readers. */
const Entries = ({ list }: { list: Entry[] }) =>
  list.map(({ date, title, kind }, i) => (
    <p className={styles[kind]} key={i}>
      {kindName[kind] && (
        <span className="hidden-text">{kindName[kind]}: </span>
      )}
      {kind === "competition" ? (
        <CompetitionLink date={date} title={title}>
          {typeset(title)}
        </CompetitionLink>
      ) : (
        typeset(title)
      )}
    </p>
  ));

/** The month as a table, for screens wide enough to read seven columns. */
export function MonthGrid(props: Props) {
  const { month, now } = props;
  return (
    <table className={styles.grid} aria-labelledby="calendar-month">
      <thead>
        <tr>
          {weekdays.map((day) => (
            <th scope="col" key={day}>
              {day}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {weeksIn(month).map((week) => (
          <tr
            className={now && week.includes(now) ? styles.thisWeek : undefined}
            key={week[0]}
          >
            {week.map((date) => {
              const outside = monthOf(date) !== month;
              return (
                <td
                  className={outside ? styles.outside : undefined}
                  aria-current={date === now ? "date" : undefined}
                  key={date}
                >
                  <div className={styles.cell}>
                    <time dateTime={date}>
                      {formatDate(
                        date,
                        outside
                          ? { month: "short", day: "numeric" }
                          : { day: "numeric" },
                      )}
                      {date === now && <span> Today</span>}
                    </time>
                    <Entries list={entriesOn(date, props)} />
                  </div>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** The month as a list of the days that have something on, for narrow screens. Today is always in it. */
export function Agenda(props: Props) {
  const { month, now } = props;
  const thisWeek =
    now && weeksIn(monthOf(now)).find((week) => week.includes(now));
  const shown = weeksIn(month)
    .flat()
    .filter((date) => monthOf(date) === month)
    .map((date) => ({ date, list: entriesOn(date, props) }))
    .filter(({ date, list }) => list.length || date === now);
  return (
    <ol className={styles.agenda} role="list" aria-labelledby="calendar-month">
      {shown.map(({ date, list }) => (
        <li
          className={thisWeek?.includes(date) ? styles.thisWeek : undefined}
          aria-current={date === now ? "date" : undefined}
          key={date}
        >
          <time dateTime={date}>
            <b>{formatDate(date, { day: "numeric" })}</b>{" "}
            {date === now ? "Today" : formatDate(date, { weekday: "long" })}
          </time>
          <div className={styles.cell}>
            {list.length ? (
              <Entries list={list} />
            ) : (
              <p className={styles.season}>Nothing scheduled</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
