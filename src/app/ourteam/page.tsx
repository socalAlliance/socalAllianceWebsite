import type { Metadata } from "next";
import "@/styles/ourteam-page.css";
import GradientDivider from "@/components/GradientDivider";
import TeamHero from "@/components/ourteam/TeamHero";
import WhatWeProvide from "@/components/ourteam/WhatWeProvide";

export const metadata: Metadata = {
  title: "Our Team — SoCal Alliance Robotics",
};

const OurTeam = () => (
  <main>
    <TeamHero />
    <GradientDivider />
    <WhatWeProvide />
  </main>
);

export default OurTeam;
