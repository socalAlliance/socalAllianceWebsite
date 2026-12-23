import type { Metadata } from "next";
import Link from "next/link";
import { pages } from "@/lib/site";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you requested does not exist.",
};

export default function NotFound() {
  return (
    <div className={`wrap ${styles.page}`}>
      <div className={styles.figure} aria-hidden="true">
        <span>4</span>
        <span className={styles.sun} />
        <span>4</span>
      </div>
      <div>
        <h1 data-reveal="rise">Page not found</h1>
        <p style={{ marginTop: ".75rem" }}>
          The page you requested does not exist.
        </p>
        <div className="actions" style={{ justifyContent: "center" }}>
          <Link className="button" href="/">
            Return home
          </Link>
        </div>
      </div>
      <nav className={styles.pages} aria-label="Other pages">
        {pages.map(({ href, label }) => (
          <Link key={href} className="link" href={href}>
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
