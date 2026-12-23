import { OutLink } from "@/components/OutLink";
import { links } from "@/lib/site";
import { VideoPlayer } from "./VideoPlayer";
import styles from "./Videos.module.css";

export function Videos() {
  return (
    <section className="wrap" aria-labelledby="videos">
      <h2 id="videos" className="hidden-text">
        Videos
      </h2>
      <div className={styles.videos}>
        <div>
          <h3 data-reveal="rise">VEX Worlds</h3>
          <VideoPlayer
            id="cJj6MhTCP9M"
            title="The VEX Worlds Experience 2025"
            poster="video-worlds"
            sizes="(max-width: 680px) 90vw, 50vw"
          />
        </div>
        <div>
          <h3 data-reveal="rise">Current season</h3>
          <VideoPlayer
            id="68NxYIAzbkY"
            title="V5RC: Override, 2026–2027 game"
            poster="video-override"
            sizes="(max-width: 680px) 90vw, 50vw"
          />
        </div>
      </div>
      <p className={styles.past}>
        <OutLink className="link" href={links.pastSeasons}>
          Past seasons
        </OutLink>
      </p>
    </section>
  );
}
