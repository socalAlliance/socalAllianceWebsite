"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { pages } from "@/lib/site";
import { Photo } from "./Photo";
import styles from "./Header.module.css";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  const [previousPath, setPreviousPath] = useState(path);
  if (previousPath !== path) {
    setPreviousPath(path);
    setOpen(false);
  }

  // While the phone menu is open: no scrolling behind it, Escape closes it, and it closes if the window gets wide.
  useEffect(() => {
    if (!open) return;
    const main = document.querySelectorAll<HTMLElement>("main, footer");
    const wide = window.matchMedia("(min-width: 51.26em)");
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggle.current?.focus({ preventScroll: true });
    };
    document.documentElement.style.overflow = "hidden";
    main.forEach((el) => (el.inert = true));
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      main.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className={`${styles.header} ${open ? styles.open : ""}`}>
      <div className={`wrap ${styles.bar}`}>
        <Link
          href="/"
          className={styles.home}
          aria-current={path === "/" ? "page" : undefined}
        >
          <Photo name="logo" alt="" first />
          SoCal Alliance
        </Link>
        <button
          ref={toggle}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-menu" className={styles.nav} aria-label="Main">
          {pages.map(({ href, label }, i) => (
            <Link
              key={href}
              href={href}
              className={styles.page}
              style={{ "--i": i } as CSSProperties}
              aria-current={path === href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          {/* not a Link: that does nothing when the address already ends in #donate */}
          <a
            href="/support/#donate"
            className={`button small ${styles.donate}`}
            style={{ "--i": pages.length } as CSSProperties}
            onClick={() => setOpen(false)}
          >
            Donate Now
          </a>
        </nav>
      </div>
    </header>
  );
}
