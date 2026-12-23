import type { Metadata } from "next";

import { Frame } from "@/components/Frame";
import { OutLink } from "@/components/OutLink";
import { Photo } from "@/components/Photo";
import { links, partners } from "@/lib/site";
import colors from "@/components/TierColors.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Support Us",
  description:
    "Your support helps us keep programs running, fund competitions, and inspire the next generation of student engineers.",
};

const tiers = [
  {
    id: "gold",
    name: "Gold",
    amount: "$2,000+",
    includes: "Everything in the tiers below",
    benefits: ["Your company featured in all promotional materials"],
  },
  {
    id: "amber",
    name: "Amber",
    amount: "$1,000+",
    includes: "Everything in the tiers below",
    benefits: [
      "Your company featured in the VEX\u00a0U team’s reveal videos",
      "Your company logo on the VEX\u00a0U team’s merchandise",
      "Your company featured at all SCA-hosted events",
    ],
  },
  {
    id: "red",
    name: "Red",
    amount: "$500+",
    includes: "Everything in the tier below",
    benefits: ["Your company logo on the VEX\u00a0U team’s robots as a decal"],
  },
  {
    id: "pink",
    name: "Pink",
    amount: "$100+",
    benefits: [
      "Your company logo on our website",
      "Your company logo on the VEX\u00a0U team’s Worlds pit poster",
    ],
  },
];

export default function Support() {
  return (
    <>
      <section className={`wrap ${styles.opening}`}>
        <div>
          <h1 data-reveal="swipe">Why support us?</h1>
          <p className="lead" data-reveal="rise">
            In order to fulfill our mission of providing robotics resources to
            the community, we need funding from people who are also passionate
            about making this happen.
          </p>
        </div>
        <section
          id="donate"
          className={styles.donate}
          aria-labelledby="donate-heading"
          tabIndex={-1}
          data-reveal="rise"
        >
          <h2 id="donate-heading">Donate Now</h2>
          <div className={styles.ways}>
            <OutLink className="button" href={links.paypal}>
              Donate with PayPal
            </OutLink>
            <OutLink className="button plain" href={links.venmo}>
              Donate with Venmo
            </OutLink>
            <OutLink className="button plain" href={links.gofundme}>
              Donate with GoFundMe
            </OutLink>
          </div>
          <p className="small quiet">
            SoCal Alliance Robotics is a 501(c)&#8288;(3) nonprofit.
          </p>
        </section>
      </section>
      <section className={`overlap ${styles.how}`} aria-labelledby="how">
        <Frame
          name="worlds-team"
          first
          full
          drift
          sizes="(max-width: 820px) 228vw, 125vw"
          className={styles.picture}
          alt="Nine SoCal Alliance members arm in arm under the VEX Robotics World Championship sign"
        />
        <div className="panel">
          <h2 id="how" data-reveal="swipe">
            How to support us
          </h2>
          <div className={styles.kinds}>
            <div data-reveal="rise">
              <h3>Monetary support</h3>
              <p>
                Direct financial support will help support our Mentors and
                VEX&nbsp;U team with raw parts procurement, registration fees,
                competitions, and travel.
              </p>
            </div>
            <div data-reveal="rise">
              <h3>Products and services</h3>
              <p>
                By donating products or services, you give students direct
                exposure to your brand and let them experience your offerings
                without worrying about cost.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={`wrap ${styles.tiers}`} aria-labelledby="tiers">
        <h2 id="tiers" data-reveal="rise">
          Support tiers
        </h2>
        <p className="quiet" data-reveal="rise">
          In money, products, and services
        </p>
        <div className={styles.layout}>
          <svg viewBox="0 0 840 800" className={styles.gear} aria-hidden="true">
            <defs>
              <path
                id="sca-gear"
                d="M612 256 L730 132 Q769 157 802 188 L733 296 Q754 339 768 386 L904 411 L905 508 L774 538 Q762 583 739 621 L809 743 L736 812 L630 730 Q585 750 540 765 L512 886 L410 886 L390 765 Q343 751 303 732 L192 798 L132 726 L195 616 L181 590 L253 590 C387 802 712 700 712 477 Q712 353 612 256 Z"
              />
            </defs>
            {tiers.map(({ id }, i) => (
              <svg
                key={id}
                className={`${styles[id]} ${colors[id]}`}
                y={i * 200 + 8}
                width="840"
                height="184"
                viewBox={`100 ${i * 200 + 118} 840 184`}
                overflow="hidden"
              >
                <use href="#sca-gear" />
              </svg>
            ))}
          </svg>
          <ol role="list" className={styles.levels}>
            {tiers.map(({ id, name, amount, includes, benefits }) => (
              <li
                key={id}
                className={`${styles[id]} ${colors[id]}`}

                data-reveal="rise"
              >
                <div className={styles.heading}>
                  <h3>{name} tier</h3>
                  <p>{amount}</p>
                </div>
                <ul role="list" className={styles.benefits}>
                  {includes && <li className={styles.includes}>{includes}</li>}
                  {benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`wrap ${styles.sponsors}`} aria-labelledby="sponsors">
        <h2 id="sponsors" data-reveal="rise">
          Our partners
        </h2>
        <ul role="list" data-reveal="rise">
          {partners.map(({ name, href, image, tier }) => (
            <li key={name} className={colors[tier]}>
              <OutLink href={href}>
                <Photo name={image} alt="" />
                <span>{name}</span>
                <small className={styles.badge}>{tier} tier</small>
              </OutLink>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
