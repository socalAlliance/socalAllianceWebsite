"use client";

import { useState } from "react";
import { Play } from "@/components/icons";
import { Photo, type ImageName } from "@/components/Photo";
import styles from "./VideoPlayer.module.css";

type Props = {
  id: string;
  title: string;
  poster: ImageName;
  sizes: string;
};

/** Shows our own poster until someone presses play. Nothing is requested from YouTube before that. */
export function VideoPlayer({ id, title, poster, sizes }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={styles.player} data-reveal="fade">
      {playing ? (
        <iframe
          ref={(frame) => frame?.focus()}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)}>
          <Photo name={poster} alt="" sizes={sizes} />
          <span className={`button ${styles.play}`}>
            <Play />
            Play<span className="hidden-text"> video: {title}</span>
          </span>
        </button>
      )}
    </div>
  );
}
