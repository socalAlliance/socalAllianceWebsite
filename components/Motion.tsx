"use client";

import { usePathname, useRouter } from "next/navigation";
import { type CSSProperties, useEffect, useRef } from "react";
import { SEEN } from "@/lib/motion";
import { pages } from "@/lib/site";

const slats = [0, 1, 2, 3, 4, 5, 6].map((n) => (
  <i key={n} style={{ "--n": n } as CSSProperties} />
));
const order = ["/", ...pages.map(({ href }) => href)];
type Trip = { to: string; from: -1 | 1; pushed: boolean };
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
const isMoving = () => "motion" in document.documentElement.dataset;

/** Marks everything with data-reveal as it comes into view. What arrives together follows one after the other. */
function watch() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, i) => {
          const element = target as HTMLElement;
          observer.unobserve(element);
          element.style.setProperty("--delay", `${Math.min(i, 5) * 90}ms`);
          element.dataset.seen = "";
          element.dispatchEvent(new Event(SEEN));
        });
    },
    { rootMargin: "0px 0px -10%" },
  );
  document
    .querySelectorAll("[data-reveal]:not([data-seen])")
    .forEach((element) => observer.observe(element));
  return observer;
}

/** The large photo at the top of a page, or half a second, whichever comes first. */
const topPhoto = () => {
  const photo = document.querySelector<HTMLImageElement>(
    'main img[fetchpriority="high"]',
  );
  return Promise.race([photo?.decode().catch(() => {}), wait(photo ? 500 : 0)]);
};

/** The opening animation, the slats that pass between pages, and what happens as things scroll into view. */
export function Motion() {
  const router = useRouter();
  const path = usePathname();
  const intro = useRef<HTMLDivElement>(null);
  const sweep = useRef<HTMLDivElement>(null);
  const shown = useRef(path); // the page on screen
  const trip = useRef<Trip>(undefined); // while the slats are out

  const move = (from: string, to: string, ms: number, gap: number) =>
    Promise.all(
      [...sweep.current!.children].map(
        (slat, i) =>
          slat.animate(
            [
              { transform: `translateX(${from})` },
              { transform: `translateX(${to})` },
            ],
            {
              duration: ms,
              delay: i * gap,
              easing: "cubic-bezier(.6, 0, .2, 1)",
              fill: "both",
            },
          ).finished,
      ),
    );

  // Links to the site's other pages: cover this page first, then change it.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link = (event.target as Element).closest?.("a");
      if (
        !link ||
        link.target ||
        link.origin !== location.origin ||
        !order.includes(link.pathname)
      )
        return;
      if (link.pathname === location.pathname) {
        if (!link.hash) {
          event.preventDefault();
          scrollTo({ top: 0 });
        }
        return;
      }
      if (!isMoving()) return;
      event.preventDefault(); // Next's own link then leaves it to us
      const to = link.pathname + link.hash;
      if (trip.current) {
        // changed their mind while the slats were out
        trip.current.to = to;
        if (trip.current.pushed) router.push(to);
        return;
      }
      const here: Trip = {
        to,
        from:
          order.indexOf(link.pathname) < order.indexOf(location.pathname)
            ? 1
            : -1,
        pushed: false,
      };
      trip.current = here;
      router.prefetch(to);
      sweep.current!.classList.add("on");
      move(`${here.from * 101}%`, "0", 360, 24).then(() => {
        here.pushed = true;
        router.push(here.to);
      });
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  // On the first page, and every time the page changes.
  useEffect(() => {
    const page = document.documentElement.dataset;
    page.ready = "";
    if (!isMoving()) return;
    let observer: IntersectionObserver | undefined;
    let gone = false;
    const start = () => {
      if (!gone) observer ??= watch();
    };
    const stop = () => {
      gone = true;
      observer?.disconnect();
    };

    if (trip.current) {
      // arrived under the slats
      const here = trip.current;
      shown.current = path;
      topPhoto()
        .then(() => {
          const leaving = move("0", `${here.from * -101}%`, 460, 26);
          setTimeout(start, 160);
          return leaving;
        })
        .then(() => {
          trip.current = undefined;
          sweep.current?.classList.remove("on");
        });
      const target = here.to.split("#")[1];
      const lost =
        !document.activeElement || document.activeElement === document.body;
      if (target || lost)
        document
          .getElementById(target ?? "content")
          ?.focus({ preventScroll: true });
      return stop;
    }

    if (shown.current !== path) {
      // the browser's own back and forward buttons
      shown.current = path;
      document
        .getElementById("content")
        ?.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 350,
          easing: "ease-out",
        });
      start();
      return stop;
    }

    if (!("intro" in page)) {
      start();
      return stop;
    }

    // The opening runs in CSS. What is under it starts to move as the first slat leaves.
    const [first, last] = [0, 6].map((n) =>
      (
        intro
          .current!.querySelectorAll("i")
          [n].getAnimations() as CSSAnimation[]
      ).find(({ animationName }) => animationName === "leave"),
    );
    const end = () => {
      delete page.intro;
      start();
      skips.forEach((name) => window.removeEventListener(name, skip));
    };
    const skip = () => {
      intro.current
        ?.animate([{ opacity: 1 }, { opacity: 0 }], 200)
        .finished.then(end);
    };
    const skips = ["pointerdown", "keydown", "wheel", "touchmove"];
    if (!first || !last) {
      end();
      return stop;
    }
    skips.forEach((name) =>
      window.addEventListener(name, skip, { passive: true, once: true }),
    );
    const timer = setTimeout(
      start,
      Math.max(
        0,
        Number(first.effect!.getComputedTiming().delay) -
          Number(first.currentTime ?? 0) +
          120,
      ),
    );
    last.finished.then(end, () => {});
    return () => {
      clearTimeout(timer);
      skips.forEach((name) => window.removeEventListener(name, skip));
      stop();
    };
  }, [path]);

  // Once something has arrived it is an ordinary element again.
  useEffect(() => {
    const onEnd = ({ target }: AnimationEvent) => {
      const element = target as HTMLElement;
      if (
        element.dataset?.reveal &&
        element.dataset.reveal !== "own" &&
        element.dataset.seen === ""
      )
        element.dataset.seen = "done";
    };
    document.addEventListener("animationend", onEnd);
    return () => document.removeEventListener("animationend", onEnd);
  }, []);

  return (
    <>
      <div className="intro" ref={intro} aria-hidden="true">
        <div className="sun">{slats}</div>
        <p>SoCal Alliance</p>
      </div>
      <div className="sweep" ref={sweep} aria-hidden="true">
        {slats}
      </div>
    </>
  );
}
