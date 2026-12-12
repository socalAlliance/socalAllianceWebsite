"use client";

import { useEffect, useRef, useState } from "react";
import { navigation } from "@/data/navigation";

// Full page navigation deliberately isolates each original page's global CSS
// during the migration. These links still target Next.js App Router routes.
const Navigation = () => {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const placeMenu = () => {
      const bottom = headerRef.current?.getBoundingClientRect().bottom ?? 0;
      document.documentElement.style.setProperty(
        "--sca-nav-bottom",
        `${Math.max(0, bottom)}px`,
      );
    };
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(!open && y > lastY && y > 100);
      lastY = y;
      placeMenu();
    };
    const onResize = () => {
      placeMenu();
      if (window.innerWidth > 600) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    placeMenu();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={`top-bar sca-nav${hidden && !open ? " hidden" : ""}`}
      role="navigation"
    >
      <a className="logo-link" href="/" aria-label="Home">
        <div className="logo" />
      </a>
      <button
        ref={toggleRef}
        type="button"
        className="nav-toggle"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="site-nav"
        style={{ position: "relative", zIndex: 1000002 }}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
      </button>
      <div
        className="nav-backdrop"
        hidden={!open}
        onClick={() => setOpen(false)}
      />
      <nav id="site-nav" className={open ? "open" : undefined}>
        {navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
};

export default Navigation;
