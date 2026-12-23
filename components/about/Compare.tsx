import type { CSSProperties } from "react";
import styles from "./Compare.module.css";

const rows = [
  { name: "Format", v5rc: "2v2", vexU: "1v1", size: "figure" },
  { name: "Robots per team", v5rc: "1", vexU: "2", size: "figure" },
  { name: "Teams", v5rc: "10,000+", vexU: "300+", size: "figure" },
  {
    name: "Designed for",
    v5rc: "6th through 12th grade",
    vexU: "Collegiate-level students",
    size: "phrase",
  },
  {
    name: "Parts and materials",
    v5rc: "Full utilization of VEX ecosystem promotes innovation under constraints.",
    vexU: "Free rein over 3D printing, plastic use, and electronics promotes unique optimizations.",
    size: "sentence",
  },
];

/** The two competitions on either side of the sun from the logo. Each slice of it names what is being compared. */
export function Compare() {
  return (
    <section className={`wrap ${styles.compare}`} aria-labelledby="compare">
      <h2 id="compare" className={styles.title} data-reveal="rise">
        <span>V5RC</span> <span>vs.</span> <span>VEX U</span>
      </h2>
      {/* The roles keep this a table for screen readers although its rows are laid out as grids. */}
      <table role="table" aria-labelledby="compare">
        <thead role="rowgroup" className="hidden-text">
          <tr role="row">
            <td role="cell" />
            <th role="columnheader" scope="col">
              V5RC
            </th>
            <th role="columnheader" scope="col">
              VEX U
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map(({ name, v5rc, vexU, size }, row) => (
            <tr
              key={name}
              role="row"
              className={styles.row}
              style={{ "--row": row } as CSSProperties}
              data-reveal="own"
            >
              <th role="rowheader" scope="row">
                <span>{name}</span>
              </th>
              <td role="cell" className={styles[size]}>
                {v5rc}
              </td>
              <td role="cell" className={styles[size]}>
                {vexU}
              </td>
            </tr>
          ))}
          <tr role="row" className={styles.both} data-reveal="rise">
            <th role="rowheader" scope="row">
              Both
            </th>
            <td role="cell" colSpan={2}>
              Same engineering notebook, interview, and skills evaluation
              process
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
