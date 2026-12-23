import type { Metadata } from "next";
import { Branches } from "@/components/about/Branches";
import { Community } from "@/components/about/Community";
import { Compare } from "@/components/about/Compare";
import { Mission } from "@/components/about/Mission";
import { Videos } from "@/components/about/Videos";
import { WhatIsVex } from "@/components/about/WhatIsVex";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded by student competitors and alumni of the VEX Robotics program, our nonprofit alliance supports schools and robotics teams by providing knowledge-sharing resources, educational videos, and essential funding.",
};

export default function About() {
  return (
    <div className={styles.page}>
      <Mission />
      <Branches />
      <WhatIsVex />
      <Videos />
      <Community />
      <Compare />
    </div>
  );
}
