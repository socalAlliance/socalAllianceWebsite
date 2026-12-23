import type { CSSProperties } from "react";
import california from "@/data/california.json";
import styles from "./CommunityMap.module.css";

const { width, height, path, losAngeles, sanDiego } = california;

const cities = [
  { name: "Los Angeles", at: losAngeles },
  { name: "San Diego", at: sanDiego },
];

// Top and height of each piece of the state. The gaps widen toward the south, like the sun in the logo.
const slices = [
  [0, 349],
  [358, 64],
  [434, 54],
  [503, 46],
  [567, 40],
  [628, 29],
  [680, 17],
];

/** Where the names end, in open ocean, so both start their line to the city from the same place. */
const labelEnd = 288;

export function CommunityMap({ className }: { className?: string }) {
  return (
    <svg
      className={`${styles.map} ${className ?? ""}`}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      data-reveal="own"
      aria-label="Map of California with Los Angeles and San Diego marked close together on the southern coast"
    >
      <defs>
        <linearGradient
          id="california-sunset"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="0"
          y2={height}
        >
          <stop stopColor="var(--yellow)" />
          <stop offset=".5" stopColor="var(--orange)" />
          <stop offset="1" stopColor="var(--pink)" />
        </linearGradient>
        <clipPath id="california">
          <path d={path} />
        </clipPath>
      </defs>
      <g clipPath="url(#california)">
        {slices.map(([y, tall], i) => (
          <rect
            key={y}
            className={styles.slice}
            style={{ "--i": i } as CSSProperties}
            y={y}
            width={width}
            height={tall}
            fill="url(#california-sunset)"
          />
        ))}
      </g>
      {cities.map(({ name, at: [x, y] }, i) => (
        <g key={name} style={{ "--i": i } as CSSProperties}>
          <text className={styles.name} x={labelEnd} y={y} dy=".34em">
            {name}
          </text>
          <path className={styles.line} d={`M${labelEnd + 10} ${y}H${x}`} />
          <circle className={styles.city} cx={x} cy={y} r="9" />
        </g>
      ))}
    </svg>
  );
}
