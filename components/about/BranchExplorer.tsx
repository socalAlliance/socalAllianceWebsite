"use client";

import {
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import styles from "./BranchExplorer.module.css";

export type Branch = { name: string; gives: Record<string, string> };

/** Six teeth, so a 60° turn always lands on the same shape. Cut out of a disc: see .gear in the styles. */
const gearHole =
  "M-21.6 -70.8L-14.8 -98.9L14.8 -98.9L21.6 -70.8A74 74 0 0 1 50.5 -54.1L78.3 -62.3L93.1 -36.6L72.1 -16.6A74 74 0 0 1 72.1 16.6L93.1 36.6L78.3 62.3L50.5 54.1A74 74 0 0 1 21.6 70.8L14.8 98.9L-14.8 98.9L-21.6 70.8A74 74 0 0 1 -50.5 54.1L-78.3 62.3L-93.1 36.6L-72.1 16.6A74 74 0 0 1 -72.1 -16.6L-93.1 -36.6L-78.3 -62.3L-50.5 -54.1A74 74 0 0 1 -21.6 -70.8Z";

const mod = (n: number, size: number) => ((n % size) + size) % size;
/** Where a name stands, by how many teeth it is from the top one. */
const places: Record<number, string> = {
  [-1]: styles.left,
  0: styles.front,
  1: styles.right,
  [-2]: styles.underLeft,
  2: styles.underRight,
  [-3]: styles.underLeft,
};

/**
 * Three branch names around a gear. The selected one sits at the top tooth, the two it helps at the side teeth,
 * so any choice is one 60° turn. Each name appears twice, on opposite teeth: as one copy turns away under the gear,
 * the other comes up on the far side. Only the three copies on top are real tabs.
 */
export function BranchExplorer({
  branches,
  children,
}: {
  branches: Branch[];
  children: ReactNode;
}) {
  const [turn, setTurn] = useState(0); // counts on past the last branch, so the gear never spins back
  const [moved, setMoved] = useState(false); // nothing animates or is announced before the first choice
  const names = useRef<(HTMLButtonElement | null)[]>([]);
  const followFocus = useRef(false);

  const count = branches.length;
  const selected = mod(turn, count);
  const front = mod(turn, count * 2);

  const step = (by: number) => {
    if (!by) return;
    setMoved(true);
    setTurn((now) => now + by);
  };
  const stepsTo = (index: number) => [0, 1, -1][mod(index - selected, count)];

  const onKeyDown = (event: KeyboardEvent) => {
    const by = {
      ArrowLeft: -1,
      ArrowRight: 1,
      Home: stepsTo(0),
      End: stepsTo(count - 1),
    }[event.key];
    if (
      by === undefined ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    )
      return;
    event.preventDefault();
    followFocus.current =
      by !== 0 && (event.target as HTMLElement).role === "tab";
    step(by);
  };

  useEffect(() => {
    if (followFocus.current) names.current[front]?.focus();
    followFocus.current = false;
  }, [front]);

  const gives = (branch: Branch) =>
    Object.entries(branch.gives)
      .map(([to, text]) => `For the ${to}: ${text}`)
      .join(" ");

  return (
    <div
      className={`${styles.explorer} ${moved ? styles.moves : ""}`}
      data-reveal="own"
      onKeyDown={onKeyDown}
    >
      <div className={styles.intro}>{children}</div>

      <div className={styles.gear} aria-hidden="true">
        <svg viewBox="-102 -102 204 204" style={{ rotate: `${turn * -60}deg` }}>
          <path
            fillRule="evenodd"
            d={`M-102 0A102 102 0 0 1 102 0A102 102 0 0 1 -102 0Z${gearHole}`}
          />
        </svg>
      </div>

      <div className={styles.names} role="tablist" aria-label="Our branches">
        {[...branches, ...branches].map(({ name }, copy) => {
          const index = copy % count;
          const place = mod(copy - turn + count, count * 2) - count;
          const isTab = Math.abs(place) <= 1;
          return (
            <button
              key={copy}
              ref={(el) => {
                names.current[copy] = el;
              }}
              type="button"
              className={`${styles.name} ${places[place]}`}
              style={{ "--angle": `${(copy - turn) * 60}deg` } as CSSProperties}
              onClick={() => step(stepsTo(index))}
              tabIndex={place === 0 ? 0 : -1}
              {...(isTab
                ? {
                    id: `branch-${index}`,
                    role: "tab",
                    "aria-selected": place === 0,
                    "aria-controls": `branch-${index}-gives`,
                    "aria-posinset": index + 1,
                    "aria-setsize": count,
                  }
                : { "aria-hidden": true })}
            >
              <span className={styles.forThe} aria-hidden="true">
                For the
              </span>
              <span className={styles.word}>{name}</span>
            </button>
          );
        })}
      </div>

      {branches.map((branch, index) => {
        const left = branches[mod(index - 1, count)].name;
        const right = branches[mod(index + 1, count)].name;
        return (
          <div
            key={branch.name}
            id={`branch-${index}-gives`}
            className={`${styles.gives} ${index === selected ? styles.shown : ""}`}
            role="tabpanel"
            aria-labelledby={`branch-${index}`}
          >
            <p className={styles.toLeft}>
              <span className="hidden-text">For the {left}: </span>
              {branch.gives[left]}
            </p>
            <p className={styles.toRight}>
              <span className="hidden-text">For the {right}: </span>
              {branch.gives[right]}
            </p>
          </div>
        );
      })}

      <div className={styles.controls}>
        <button type="button" className="button soft" onClick={() => step(-1)}>
          Previous<span className="hidden-text"> branch</span>
        </button>
        <button type="button" className="button soft" onClick={() => step(1)}>
          Next<span className="hidden-text"> branch</span>
        </button>
      </div>

      <p className="hidden-text" aria-live="polite">
        {moved && `${branches[selected].name}. ${gives(branches[selected])}`}
      </p>
    </div>
  );
}
