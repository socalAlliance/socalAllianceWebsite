import Link from "next/link";
import { Frame } from "@/components/Frame";
import { MissionSun } from "./MissionSun";
import styles from "./Mission.module.css";

export function Mission() {
  return (
    <section className={styles.mission}>
      <div className={`wrap ${styles.flow}`}>
        <MissionSun className={styles.sun} />
        <h1 data-reveal="swipe">Our mission</h1>
        <p className={styles.lead} data-reveal="rise">
          Founded by student competitors and alumni of the VEX Robotics program,
          our nonprofit alliance supports schools and robotics teams by
          providing knowledge-sharing resources, educational videos, and
          essential funding for our community across VEX U, V5RC, and several
          other&nbsp;programs.
        </p>
        <p className={styles.promise} data-reveal="rise">
          We are dedicated to building a stronger, more inviting community for
          students one team at a time.
        </p>
        <Link className={`button ${styles.donate}`} href="/support/#donate">
          Donate Now
        </Link>
        <Frame
          className={styles.photo}
          name="teaching"
          sizes="(max-width: 820px) 100vw, 40vw"
          alt="A presenter holding up a small air tank in front of a slide titled Air Tank &amp; Tubing"
        />
        <div className={`stack ${styles.more}`} data-reveal="rise">
          <p>
            Our college members mentor high school teams and promote VEX
            Robotics as a hands-on way to gain real engineering experience. It’s
            small enough for every member to make a real impact without the high
            costs of larger competitions.
          </p>
          <p>
            We also support VEX Robotics teams at the middle school, high
            school, and college levels by sharing resources, volunteers, and
            collaboration opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}
