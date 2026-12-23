import type { Metadata } from "next";
import { OutLink } from "@/components/OutLink";
import { Frame } from "@/components/Frame";
import type { ImageName } from "@/components/Photo";
import { Calendar } from "@/components/projects/Calendar";
import { links } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "See how we’re working towards our mission of uplifting students through our various initiatives and programs.",
};

type Project = {
  name: string;
  text: string;
  href: string;
  photo: ImageName;
  alt: string;
};

const projects: Project[] = [
  {
    name: "Volunteer newsletter",
    text: "Sign up to stay in the loop about competitions that could use your help.",
    href: links.volunteerNewsletter,
    photo: "scrimmage",
    alt: "A scrimmage seen from above: students and robots around a table beside the practice field",
  },
  {
    name: "Competing teams",
    text: "See the teams we’re personally involved with.",
    href: links.competingTeams,
    photo: "bracket",
    alt: "A student studies an elimination bracket on a screen, with SCA in the finals as first seed",
  },
  {
    name: "Volunteer record",
    text: "See the past competitions we’ve helped run.",
    href: links.volunteerRecord,
    photo: "team-gym",
    alt: "Students and volunteers with their robots on a competition field in a school gym",
  },
  {
    name: "Educational resources",
    text: "This is how we can reach more people out of our region.",
    href: links.youtube,
    photo: "robot-rings",
    alt: "A VEX robot stacking blue rings on a goal",
  },
];

export default function Projects() {
  return (
    <>
      <section>
        <div className={`wrap ${styles.opening}`}>
          <h1 data-reveal="swipe">What we’re doing</h1>
          <p className="lead" data-reveal="rise">
            See how we’re working towards our mission of uplifting students
            through our various initiatives and programs.
          </p>
        </div>
        <ul className={styles.projects} role="list">
          {projects.map(({ name, text, href, photo, alt }, i) => (
            <li className={styles.project} key={name} data-reveal="own">
              <div className={`wrap ${styles.row}`}>
                <div className={styles.words}>
                  <h2>
                    <OutLink href={href}>{name}</OutLink>
                  </h2>
                  <p>{text}</p>
                </div>
                <Frame
                  name={photo}
                  className={styles.photo}
                  sizes="(max-width: 720px) 220px, 320px"
                  alt={alt}
                  first={i === 0}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section
        className={styles.schedule}
        id="calendar"
        aria-labelledby="calendar-title"
      >
        <div className="wrap">
          <Calendar />
        </div>
      </section>
    </>
  );
}
