import { Frame } from "@/components/Frame";
import { OutLink } from "@/components/OutLink";
import { links } from "@/lib/site";
import styles from "./WhatIsVex.module.css";

export function WhatIsVex() {
  return (
    <section className="overlap" aria-labelledby="what-is-vex">
      <Frame
        full
        drift
        name="robot-close"
        className={styles.photo}
        sizes="(max-width: 820px) 190vw, 130vw"
        alt="Close-up of team 34690A’s metal robot on the competition field, beside a post stacked with blue rings"
      />
      <div className="panel end">
        <h2 id="what-is-vex" data-reveal="swipe">
          What is VEX Robotics?
        </h2>
        <div className="stack" data-reveal="rise">
          <p>
            VEX Robotics is an international STEM program that challenges
            students to design, build, and program robots to compete in annual
            engineering based games. It is offered from middle school through
            college.
          </p>
          <p>
            It emphasizes creative problem-solving, iterative design, and
            collaboration under real constraints. Through this, students gain a
            practical understanding of how engineers approach complex problems
            from concept to execution.
          </p>
          <p>
            <OutLink className="link" href={links.vex}>
              Visit VEX Robotics
            </OutLink>
          </p>
        </div>
      </div>
    </section>
  );
}
