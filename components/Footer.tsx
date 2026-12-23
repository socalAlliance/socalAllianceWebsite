import Link from "next/link";
import { links, pages, site } from "@/lib/site";
import { Email } from "./Email";
import { Instagram, Mail, TikTok, YouTube } from "./icons";
import { OutLink } from "./OutLink";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.about}>
          <Link href="/" className={styles.name}>
            {site.name}
          </Link>
          <p>{site.nonprofit.replace("(c)(3)", "(c)\u2060(3)")}</p>
          <p>
            Contact <Email /> for any other questions.
          </p>
          <a href="/support/#donate" className={`button ${styles.donate}`}>
            Donate Now
          </a>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </div>
        <nav className={styles.list} aria-label="Footer">
          {pages.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className={styles.list}>
          <OutLink href={links.instagram}>
            <Instagram />
            Instagram
          </OutLink>
          <OutLink href={links.tiktok}>
            <TikTok />
            TikTok
          </OutLink>
          <OutLink href={links.youtube}>
            <YouTube />
            YouTube
          </OutLink>
          <OutLink href={links.requestForm}>
            <Mail />
            Request mentors or volunteers
          </OutLink>
        </div>
      </div>
      <div className={styles.slats} aria-hidden="true" />
    </footer>
  );
}
