export const projects = [
  {
    title: "VOLUNTEER NEWSLETTER",
    href: "https://14578ca5.sibforms.com/serve/MUIFAJds44inN2HQmqXV6N5_bqEzi3uEK2AA9nXQyDpP5t_hxbWXijXalflpmmdjnbNZS0FckM9rfoKwJ3PrEziCLYc-XhQIkPnhSBMlgOU5PMyR0vz8qOv5YdJhQeBq2wpKvwGIQocreFu262YPMu9y_zE_rOoIpysrJJpd4YjXbo4xDe-GBM2zguHCj9l6JQ20_45Jx28AuS2LDA%3D%3D?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAb21jcAWJT3dleHRuA2FlbQIxMQBwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp5LdwMPOsayUeYXNFFT_oreQNXjFMD59wOmfwuP9WlpRXLFxXqF5Pkbx2MzK_aem_Bx-MKYPfqALtHAE7vlKDvA",
    image: "/images/scrimming.png",
    alt: "Robotics competition",
    description:
      "Sign up to stay in the loop about competitions that could use your help.",
  },
  {
    title: "COMPETING TEAMS",
    href: "https://docs.google.com/document/d/1ytcRuUcWIWxwsZIfzGv6c_-Vg2tsbZ0OXDBiRyXImR0/edit?usp=sharing",
    image: "/images/competing-teams.png",
    alt: "Competition elimination bracket",
    description: "See the teams we're personally involved with.",
  },
  {
    title: "VOLUNTEER RECORD",
    href: "https://docs.google.com/document/d/17gKdwJgWM0LbqSmfvf68YcsC7uPvrioFGI1wJeIiZ_A/edit?usp=sharing",
    image: "/images/Banner.png",
    alt: "Competition volunteers",
    description: "See the past competitions we've helped run.",
  },
  {
    title: "EDUCATIONAL RESOURCES",
    href: "https://www.youtube.com/@SCA_ORG",
    image: "/images/youtube-channel.png",
    alt: "SCA YouTube channel",
    description: "This is how we can reach more people out of our region.",
  },
];

export type Project = (typeof projects)[number];
