"use client";

import { useState } from "react";
import { partners } from "@/lib/site";
import { OutLink } from "./OutLink";
import { Photo } from "./Photo";
import colors from "./TierColors.module.css";
import styles from "./Partners.module.css";

/** The three partners, moving slowly. Stops on hover, on focus, with the button, and for reduced motion. */
export function Partners() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-labelledby="partners">
      <div className={`wrap ${styles.head}`}>
        <h2 id="partners" data-reveal="rise">
          Our partners
        </h2>
        <button
          type="button"
          className="link"
          onClick={() => setPaused(!paused)}
        >
          {paused ? "Resume movement" : "Pause movement"}
        </button>
      </div>
      <div
        className={`${styles.window} ${paused ? styles.paused : ""}`}
        data-reveal="rise"
      >
        <div className={styles.track}>
          {[0, 1, 2, 3, 4, 5].map((copy) => (
            <ul
              key={copy}
              className={styles.set}
              aria-hidden={copy > 0 || undefined}
            >
              {partners.map(({ name, href, image, tier }) => (
                <li key={name}>
                  <OutLink
                    href={href}
                    className={`${styles.tile} ${colors[tier]}`}
                    tabIndex={copy > 0 ? -1 : undefined}
                  >
                    <Photo name={image} alt="" />
                    <strong className={styles.label}>
                      {name}
                      <small>{tier} tier</small>
                    </strong>
                  </OutLink>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
