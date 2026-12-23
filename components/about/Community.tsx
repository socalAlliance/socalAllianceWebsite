import { CommunityMap } from "./CommunityMap";
import { Gallery } from "./Gallery";
import styles from "./Community.module.css";

export function Community() {
  return (
    <section className={`wrap ${styles.community}`} aria-labelledby="community">
      <div className={styles.words}>
        <h2 id="community" data-reveal="rise">
          A <span className={styles.whole}>close-knit</span> community
        </h2>
        <p data-reveal="rise">
          What sets our community apart is our regional proximity to one
          another. Centered around the two major hubs of Los Angeles and San
          Diego, we host gatherings, scrimmages, and competitions that foster
          meaningful connections and accelerate learning.
        </p>
      </div>
      <CommunityMap className={styles.map} />
      <Gallery className={styles.gallery} />
    </section>
  );
}
