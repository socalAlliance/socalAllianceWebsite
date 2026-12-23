"use client";

import { useEffect, useRef } from "react";
import { SEEN } from "@/lib/motion";

/** A number that counts up as it comes into view. The finished number is what search engines and screen readers get. */
export function Count({ to, unit }: { to: number; unit: string }) {
  const root = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = root.current!;
    let frame = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const done = Math.min(1, Math.max(0, now - start) / 1400);
        element.textContent = `${Math.round(to * (1 - (1 - done) ** 4))}${unit}`;
        if (done < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    element.addEventListener(SEEN, run);
    return () => {
      element.removeEventListener(SEEN, run);
      cancelAnimationFrame(frame);
      element.textContent = `${to}${unit}`;
    };
  }, [to, unit]);
  return (
    <span ref={root} data-reveal="rise">
      {to}
      {unit}
    </span>
  );
}
