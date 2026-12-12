"use client";

import { usePathname } from "next/navigation";
import { socials } from "@/data/socials";

const Footer = () => {
  const path = usePathname().replace(/index\.html$/, "");
  const showContact = path === "/support/" || path === "/support";
  const uppercase =
    path === "/" || path === "/projects/" || path === "/projects";
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-left">
          <a className="logo-link" href="/" aria-label="Home">
            <div className="logo" />
          </a>
          <div>
            <p className="footer-copy">
              {uppercase
                ? "© 2025 SOCAL ALLIANCE ROBOTICS. ALL RIGHTS RESERVED."
                : "© 2025 SoCal Alliance Robotics. All rights reserved."}
            </p>
            <p className="footer-sub">
              SoCal Alliance Robotics is a 501(c)(3) nonprofit public benefit
              organization based in California that provides robotics education
              to children of all communities.
              {showContact &&
                " Contact socalalliancenonprofit@gmail.com for any other questions."}
            </p>
          </div>
        </div>
        <div className="footer-center">
          <a href="/support/" aria-label="Donate now">
            <img
              className="donate-img"
              src="/images/Donatewhite.png"
              alt="Donate Now"
            />
          </a>
          <div className="footer-social" aria-label="Social links">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener"
                aria-label={social.label}
              >
                <img src={social.image} alt={social.label} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
