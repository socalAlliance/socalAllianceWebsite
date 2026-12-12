"use client";

import { useEffect, useRef, useState } from "react";
import { roles } from "@/data/roles";

const Branches = () => {
  const [state, setState] = useState({ index: 0, angle: 0 });
  const hostRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const choose = (index: number) =>
    setState((previous) => ({ index, angle: previous.angle + 60 }));
  const move = (direction: number) =>
    setState((previous) => ({
      index: (previous.index + direction + roles.length) % roles.length,
      angle: previous.angle + 60 * direction,
    }));
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    const host = hostRef.current;
    const container = containerRef.current;
    if (!host || !container) return;
    const bg = host.querySelector<HTMLElement>(".bg-split");
    const effects = host.querySelector<HTMLElement>(".background-effects");
    const sync = () => {
      const height = container.getBoundingClientRect().height;
      const h = window.innerWidth <= 1122 ? Math.round(height * 0.95) : height;
      const top = Math.max(0, Math.round((height - h) / 2));
      host.style.minHeight = `${Math.min(Math.ceil(height) + 100, 600)}px`;
      for (const element of [bg, effects]) {
        if (element) {
          element.style.height = `${h}px`;
          element.style.top = `${top}px`;
        }
      }
      if (effects) effects.style.minHeight = `${Math.ceil(height) + 100}px`;
    };
    const observer = new ResizeObserver(sync);
    observer.observe(container);
    sync();
    window.addEventListener("resize", sync);
    window.addEventListener("keydown", onKey);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sync);
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  const active = roles[state.index];
  const others = roles.filter((_, i) => i !== state.index);
  return (
    <div className="integrated-approach" ref={hostRef}>
      <div
        className="integrated-bar meet-bar partnerships-banner"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: "10",
        }}
      >
        <h2>OUR BRANCHES</h2>
      </div>
      <div className="background-effects" style={{ height: "100vh" }} />
      <div className="bg-split">
        <div className="bg-split__half bg-split__left"></div>
        <div className="bg-split__half bg-split__right"></div>
      </div>
      <section
        aria-label="Triangular ties roles explorer"
        className="roles-demo"
        id="roles-demo"
        ref={containerRef}
      >
        <div className="rd-labels" id="rd-labels">
          {roles.map((role, index) => (
            <button
              type="button"
              className={`rd-chip${index === state.index ? " active" : ""}`}
              aria-pressed={index === state.index}
              key={role.label}
              onClick={() => choose(index)}
            >
              {role.label}
            </button>
          ))}
        </div>
        <div className="rd-stage">
          <div className="rd-gear-pane">
            <svg
              style={{ transform: `rotate(${state.angle}deg)` }}
              aria-hidden="true"
              className="rd-gear"
              id="rd-gear"
              viewBox="0 0 512 512"
            >
              <defs>
                <linearGradient
                  id="rd-grad"
                  x1="0%"
                  x2="100%"
                  y1="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="var(--rd-accent1)"></stop>
                  <stop offset="100%" stopColor="var(--rd-accent2)"></stop>
                </linearGradient>
              </defs>
              <path
                d="M487.4 315.7l-43.3-25c3.5-17.7 5-36.1 4.2-54.9l43.6-25.2c3.1-1.8 4.6-5.5 3.6-9-8.8-29.5-22.8-56.8-41.2-80.8-2.3-3-6.4-4-9.8-2.4l-43.7 20.5c-13.1-12.8-27.9-24-44.1-33.3l5.1-47.9c.4-3.6-1.7-7-5.1-8.4-29.3-12.1-60.9-18.8-93.5-19.1-3.7 0-7 2.2-8.2 5.6l-17.6 45.3c-18.6 1.7-36.7 5.7-53.9 11.7l-32.1-35.8c-2.5-2.8-6.6-3.5-9.9-1.8-27.1 13.3-51.9 31.3-73.4 53.1-2.6 2.6-3.1 6.7-1.2 9.9l24.2 40.4c-10.5 15.8-18.9 32.9-24.9 50.9l-46.6 2.6c-3.7.2-6.8 2.9-7.6 6.4-5.8 30.7-5.5 62.8 1 95 0 0 0 0 0 .1.7 3.6 3.6 6.2 7.3 6.4l46.3 3.1c6.2 18.3 14.7 35.5 25 51.3l-24.3 39.9c-2 3.3-1.5 7.4 1.2 9.9 21.6 21.6 46.4 39.3 73.4 52.1 3.4 1.7 7.5.9 9.9-1.9l32.6-36.7c17.1 6 35.1 9.8 53.5 11.3l17.2 44.6c1.2 3.3 4.5 5.5 8.1 5.4 32.4-.7 64-7.5 93.3-19.7 3.4-1.4 5.4-4.9 5-8.5l-5.3-47.6c16.1-9.3 30.8-20.7 43.8-33.6l43.5 20.3c3.4 1.6 7.5.6 9.8-2.4 18.3-24 32.1-51.4 40.8-80.8 1-3.5-.6-7.2-3.8-8.9zM256 368c-61.9 0-112-50.1-112-112s50.1-112 112-112 112 50.1 112 112-50.1 112-112 112z"
                fill="url(#rd-grad)"
              ></path>
            </svg>
            <div className="rd-arrows">
              <button
                aria-label="Previous"
                className="rd-arrow"
                type="button"
                onClick={() => move(-1)}
              >
                ‹
              </button>
              <button
                aria-label="Next"
                className="rd-arrow"
                type="button"
                onClick={() => move(1)}
              >
                ›
              </button>
            </div>
          </div>
          <div className="rd-text">
            <h3 className="rd-title" id="rd-title">
              {active.label}
            </h3>
            <p className="rd-sub" />
            <div className="rd-cards">
              {others.map((role) => (
                <article className="rd-card" key={role.label}>
                  <h4>{role.label}</h4>
                  <p>{active.descriptions[role.label]}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Branches;
