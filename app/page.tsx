import { AwardFact } from "@/components/Achievements";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ComingUp } from "@/components/ComingUp";
import { Count } from "@/components/Count";
import { Frame } from "@/components/Frame";
import { Newsletter } from "@/components/Newsletter";
import { Partners } from "@/components/Partners";
import { Photo } from "@/components/Photo";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.opening}>
        <div className={styles.picture} data-reveal="fade">
          <Photo
            name="bridge"
            first
            sizes="(max-width: 600px) 215vw, 100vw"
            alt="A group of SoCal Alliance members leaning on a bridge railing, one holding up an Excellence Award"
          />
          <div className={styles.lines} aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((line) => (
              <i key={line} style={{ "--line": line } as CSSProperties} />
            ))}
          </div>
        </div>
        <div className={`wrap ${styles.words}`}>
          <h1 data-reveal="swipe">Founded by competitors for competitors</h1>
          <div data-reveal="rise">
            <p className="lead">
              See how we’re empowering the next generation of engineers through
              collaboration, <span>resource-sharing,</span> and mutual growth.
            </p>
            <div className="actions">
              <Link className="button" href="/about/">
                Learn more
              </Link>
              <Link className="link" href="/about/#what-is-vex">
                What is VEX Robotics?
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap" aria-label="SoCal Alliance in numbers">
        <dl className={styles.facts}>
          <div>
            <dt data-reveal="rise">teams helped</dt>
            <dd>
              <Count to={30} unit="+" />
            </dd>
          </div>
          <div>
            <dt data-reveal="rise">member community</dt>
            <dd>
              <Count to={180} unit="+" />
            </dd>
          </div>
          <div>
            <dt data-reveal="rise">student founded</dt>
            <dd>
              <Count to={100} unit="%" />
            </dd>
          </div>
          <AwardFact />
        </dl>
      </section>

      <section className="overlap" aria-labelledby="story">
        <Frame
          name="flag"
          full
          drift
          className={styles.flag}
          sizes="(max-width: 820px) 232vw, 150vw"
          alt="A VEX World Championship flag with SoCal Alliance team numbers, held up in front of the ocean"
        />
        <div className="panel">
          <h2 id="story" data-reveal="swipe">
            Our Founding Story
          </h2>
          <div className="stack" data-reveal="rise">
            <p>
              Our organization was founded in 2022 after a seemingly
              inconsequential act: one team sharing a few spare parts with
              another during a critical point in a competition. What initially
              appeared to be a simple act of generosity became the foundation
              for a growing community grounded in respect and collaboration.
            </p>
            <p>
              Our aim is to make VEX knowledge easier to access. Most of us
              learned through other students, so we share what we’ve learned to
              make robotics more welcoming, inclusive, and educational for
              everyone.
            </p>
            <p>
              <Link className="link" href="/ourteam/">
                Meet our team
              </Link>
            </p>
          </div>
        </div>
      </section>

      <div className={`wrap ${styles.news}`}>
        <ComingUp />
        <Newsletter />
      </div>

      <Partners />

      <section className={`overlap ${styles.close}`} aria-labelledby="why">
        <Frame
          full
          drift
          name="state-championship"
          className={styles.group}
          sizes="(max-width: 820px) 121vw, 90vw"
          alt="About twenty team members behind light-up letters at the VEX Robotics California State Championship, their robots lined up in front"
        />
        <div className="panel">
          <h2 id="why" data-reveal="swipe">
            Why support us?
          </h2>
          <div data-reveal="rise">
            <p>
              Your support helps us keep programs running, fund competitions,
              and inspire the next generation of student engineers.
            </p>
            <div className="actions">
              <Link className="button" href="/support/">
                Support Us
              </Link>
              <Link className="link" href="/projects/">
                See our projects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
