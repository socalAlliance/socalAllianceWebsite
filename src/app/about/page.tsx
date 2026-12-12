import type { Metadata } from "next";
import "@/styles/about-page.css";
import GradientDivider from "@/components/GradientDivider";
import Mission from "@/components/about/Mission";
import Branches from "@/components/about/Branches";
import VexOverview from "@/components/about/VexOverview";
import VexVideos from "@/components/about/VexVideos";
import Community from "@/components/about/Community";
import VexComparison from "@/components/about/VexComparison";

export const metadata: Metadata = {
  title: "About Us — SoCal Alliance Robotics",
};

const About = () => (
  <main>
    <Mission />
    <GradientDivider />
    <Branches />
    <GradientDivider />
    <VexOverview />
    <VexVideos />
    <Community />
    <VexComparison />
  </main>
);

export default About;
