"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Photo, type ImageName } from "@/components/Photo";
import styles from "./Gallery.module.css";

const photos: { name: ImageName; alt: string }[] = [
  {
    name: "robot-3324b",
    alt: "Robot with a red 3324B number plate leaning over the edge of a competition field, with people watching behind it",
  },
  {
    name: "robot-lift",
    alt: "Close-up of a robot’s arm blurred by its own movement, with red gears and a pale gray wheel",
  },
  {
    name: "robot-rings",
    alt: "Team 34690A’s robot beside a post holding two blue rings, with a person in black and white stripes in the foreground",
  },
];

export function Gallery({ className }: { className?: string }) {
  const [current, setCurrent] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const settle = useRef<number>(undefined);

  function show(next: number) {
    const index = (next + photos.length) % photos.length;
    setCurrent(index);
    track.current?.scrollTo({ left: index * track.current.clientWidth });
  }

  // After a swipe, or once a button's movement has ended, read the position from where the photos stopped.
  function onScroll() {
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(() => {
      if (track.current)
        setCurrent(
          Math.round(track.current.scrollLeft / track.current.clientWidth),
        );
    }, 140);
  }

  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    show(current + step);
  }

  return (
    <div
      className={`${styles.gallery} ${className ?? ""}`}
      role="group"
      data-reveal="rise"
      aria-label="Robots at competitions"
      onKeyDown={onKeyDown}
    >
      <div
        ref={track}
        className={styles.track}
        role="group"
        aria-label="Photos, change them with the arrow keys"
        tabIndex={0}
        onScroll={onScroll}
      >
        {photos.map((photo) => (
          <Photo key={photo.name} {...photo} sizes="480px" />
        ))}
      </div>
      <div className={styles.controls}>
        <p aria-live="polite">
          {current + 1} of {photos.length}
        </p>
        <button
          type="button"
          className="button soft"
          onClick={() => show(current - 1)}
        >
          Previous<span className="hidden-text"> photo</span>
        </button>
        <button
          type="button"
          className="button soft"
          onClick={() => show(current + 1)}
        >
          Next<span className="hidden-text"> photo</span>
        </button>
      </div>
    </div>
  );
}
