import type { CSSProperties } from "react";
import styles from "./MissionSun.module.css";

const cuts = [0, 1, 2, 3, 4, 5];

/** The sun from the logo. It comes up with the page, then ground-colored cuts open at its waist and widen as they sink. */
export function MissionSun({ className }: { className?: string }) {
  return (
    <div
      className={`${styles.sun} ${className ?? ""}`}
      aria-hidden="true"
      data-reveal="own"
    >
      <div>
        {cuts.map((cut) => (
          <span key={cut} style={{ "--cut": cut } as CSSProperties} />
        ))}
      </div>
    </div>
  );
}
