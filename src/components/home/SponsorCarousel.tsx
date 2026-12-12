"use client";

import { useEffect, useRef } from "react";
import { sponsors } from "@/data/sponsors";

const SponsorCarousel = () => {
  const trackRef = useRef<HTMLUListElement>(null);
  const pausedRef = useRef(false);
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let request = 0;
    let x = 0;
    let last = performance.now();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const move = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const first = track.firstElementChild;
      // Each pair repeats, so resetting at one pair is seamless and does not
      // move or duplicate React-owned DOM nodes.
      if (first && !pausedRef.current && !reducedMotion.matches) {
        const gap = parseFloat(getComputedStyle(track).gap) || 24;
        const second = first.nextElementSibling;
        const cycle =
          first.getBoundingClientRect().width +
          (second?.getBoundingClientRect().width ?? 0) +
          gap * 2;
        if (cycle > 0) x = (x + dt * 60) % cycle;
        track.style.transform = `translate3d(-${x}px,0,0)`;
      }
      request = requestAnimationFrame(move);
    };
    request = requestAnimationFrame(move);
    return () => cancelAnimationFrame(request);
  }, []);
  return (
    <section className="sponsor-carousel-section">
      <h2 className="carousel-title">OUR PARTNERS</h2>
      <div className="sponsor-marquee">
        <div
          className="sponsor-viewport"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
          onFocus={() => {
            pausedRef.current = true;
          }}
          onBlur={() => {
            pausedRef.current = false;
          }}
        >
          <ul ref={trackRef} className="marquee" id="sponsorTrack">
            {Array.from({ length: 10 }, () => sponsors)
              .flat()
              .map((sponsor, index) => (
                <li key={`${sponsor.label}-${index}`}>
                  <a
                    className={`sponsor-logo ${sponsor.tier}`}
                    href={sponsor.href}
                    rel="noopener"
                    target="_blank"
                  >
                    <img alt={sponsor.label} src={sponsor.image} />
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
export default SponsorCarousel;
