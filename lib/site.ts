// Names, links and facts used on more than one page.
export const site = {
  name: "SoCal Alliance Robotics",
  url: "https://socalalliance.org",
  description:
    "Founded by competitors for competitors. Supporting robotics education, collaboration, and shared learning.",
  nonprofit:
    "SoCal Alliance Robotics is a 501(c)(3) nonprofit public benefit organization based in California that provides robotics education to children of all communities.",
  email: "socalalliancenonprofit@gmail.com",
  analyticsId: "G-65LTDNTZ16",
};

export const pages = [
  { href: "/about/", label: "About Us" },
  { href: "/ourteam/", label: "Our Team" },
  { href: "/projects/", label: "Projects" },
  { href: "/support/", label: "Support Us" },
];

export const links = {
  instagram: "https://www.instagram.com/socal_robotics_alliance",
  requestForm:
    "https://docs.google.com/forms/d/e/1FAIpQLScGGJLw2yV9QkPJk8zACn_MSqXgCfeg9FaOOrdy1TTCh5fFEg/viewform",
  tiktok: "https://www.tiktok.com/@sca_vexu",
  youtube: "https://www.youtube.com/@SCA_ORG",
  volunteerNewsletter:
    "https://14578ca5.sibforms.com/serve/MUIFAJds44inN2HQmqXV6N5_bqEzi3uEK2AA9nXQyDpP5t_hxbWXijXalflpmmdjnbNZS0FckM9rfoKwJ3PrEziCLYc-XhQIkPnhSBMlgOU5PMyR0vz8qOv5YdJhQeBq2wpKvwGIQocreFu262YPMu9y_zE_rOoIpysrJJpd4YjXbo4xDe-GBM2zguHCj9l6JQ20_45Jx28AuS2LDA%3D%3D",
  competingTeams:
    "https://docs.google.com/document/d/1ytcRuUcWIWxwsZIfzGv6c_-Vg2tsbZ0OXDBiRyXImR0/edit?usp=sharing",
  volunteerRecord:
    "https://docs.google.com/document/d/17gKdwJgWM0LbqSmfvf68YcsC7uPvrioFGI1wJeIiZ_A/edit?usp=sharing",
  vex: "https://www.vexrobotics.com",
  pastSeasons:
    "https://www.youtube.com/playlist?list=PLXdulAseEztM8V1McWUl0aVkL1_CMnCgf",
  paypal: "https://www.paypal.com/donate/?hosted_button_id=GFZC2JXUR5NRQ",
  venmo: "https://account.venmo.com/u/SCA_Robotics",
  gofundme: "https://www.gofundme.com/f/support-scas-journey-to-worlds-2026",
};

export const partners = [
  {
    name: "Polymaker",
    href: "https://polymaker.com/",
    image: "polymaker",
    tier: "pink",
  },
  {
    name: "McBride",
    href: "https://mcbride.lbschools.net",
    image: "mcbride",
    tier: "amber",
  },
  {
    name: "Spartan Design Robotics",
    href: "https://spartandesignrobotics.org",
    image: "spartan-design",
    tier: "gold",
  },
] as const;
