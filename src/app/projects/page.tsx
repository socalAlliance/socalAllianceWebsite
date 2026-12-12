import type { Metadata } from "next";
import "@/styles/projects-page.css";
import GradientDivider from "@/components/GradientDivider";
import ProjectsHero from "@/components/projects/ProjectsHero";
import ProjectGrid from "@/components/projects/ProjectGrid";
import Calendar from "@/components/projects/Calendar";

export const metadata: Metadata = {
  title: "Projects — SoCal Alliance Robotics",
};

const Projects = () => (
  <main>
    <ProjectsHero />
    <GradientDivider />
    <ProjectGrid />
    <GradientDivider />
    <Calendar />
  </main>
);

export default Projects;
