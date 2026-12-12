import type { Metadata } from "next";
import "@/styles/home-page.css";
import GradientDivider from "@/components/GradientDivider";
import HomeHero from "@/components/home/HomeHero";
import Stats from "@/components/home/Stats";
import HomeAbout from "@/components/home/HomeAbout";
import SponsorCarousel from "@/components/home/SponsorCarousel";

export const metadata: Metadata = { title: "SoCal Alliance Robotics" };

const Home = () => (
  <main>
    <HomeHero />
    <GradientDivider />
    <Stats />
    <GradientDivider />
    <HomeAbout />
    <GradientDivider />
    <SponsorCarousel />
  </main>
);

export default Home;
