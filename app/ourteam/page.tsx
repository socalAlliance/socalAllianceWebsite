import { Achievements } from "@/components/Achievements";
import type { Metadata } from "next";
import { Frame } from "@/components/Frame";
import { OutLink } from "@/components/OutLink";
import { links } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "We’re a team built by VRC alumni with a shared passion for robotics, community, and growth.",
};

const provide = [
  {
    name: "Mentoring",
    text: "We mentor locally and online, helping students and teams grow their skills. Anyone who reaches out deserves support, and we’re always ready to lend a hand.",
  },
  {
    name: "Tutorials",
    text: "We create tutorials, build guides, and general VEX education content to make robotics knowledge more accessible.",
  },
  {
    name: "Community",
    text: "Across the internet and in person, our members stay active in the community sharing, mentoring, and connecting with teams everywhere.",
  },
];

export default function OurTeam() {
  return (
    <div className={styles.page}>
      <section className={styles.opening}>
        <div className={styles.top}>
          <h1 data-reveal="swipe">Our Team</h1>
          <div className={styles.stands} aria-hidden="true" data-reveal="own">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <Frame
          name="team-gym"
          first
          full
          className={styles.gym}
          sizes="(max-width: 640px) 120vw, 100vw"
          alt="SoCal Alliance members gathered behind their robots on a competition field, in front of yellow gym bleachers"
        />
      </section>

      <section className={`wrap ${styles.story}`} aria-label="Who we are">
        <p className="lead" data-reveal="rise">
          We’re a team built by VRC alumni with a shared passion for robotics,
          community, and growth.
        </p>
        <div className="stack" data-reveal="rise">
          <p>
            We started as an alliance between several Southern California high
            school teams and grew into a unified group who continue to build,
            compete, and give back to our community. Collectively, we’ve earned
            every type of award VEX has to offer and many duplicates but our
            proudest award is the community we’ve built along the way.
          </p>
          <p>
            Locally, we mentor teams, volunteer at tournaments, and visit local
            schools to make robotics more accessible to everyone.
          </p>
        </div>
      </section>

      <Achievements />
      <section
        className={`overlap ${styles.provide}`}
        aria-labelledby="provide"
      >
        <Frame
          full
          drift
          className={styles.championship}
          name="state-championship"
          sizes="(max-width: 820px) 121vw, 100vw"
          alt="Team members in front of a VEX Robotics California State Championship banner, behind light-up letters reading #VEX CA R4 and a row of robots"
        />
        <div className="panel">
          <div>
            <h2 id="provide" data-reveal="swipe">
              What we provide
            </h2>
            <p className="lead" data-reveal="rise">
              Our goal is to support teams, not outshine them.
            </p>
          </div>
          <dl className={styles.list}>
            {provide.map(({ name, text }) => (
              <div key={name} data-reveal="rise">
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`wrap ${styles.close}`} aria-label="Get in touch">
        <p className={styles.belief} data-reveal="rise">
          VEX should be open, supportive, and built on the idea that no one
          should have to learn alone.
        </p>
        <div className="actions" data-reveal="rise">
          <OutLink className="button" href={links.requestForm}>
            Ask for help
          </OutLink>
          <OutLink className="link" href={links.youtube}>
            Watch our tutorials
          </OutLink>
          <OutLink className="link" href={links.competingTeams}>
            See our teams
          </OutLink>
        </div>
      </section>
    </div>
  );
}
