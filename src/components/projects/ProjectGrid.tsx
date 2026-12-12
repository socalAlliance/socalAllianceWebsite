import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

const ProjectGrid = () => (
  <section
    className="features"
    aria-label="Projects and volunteering resources"
  >
    {projects.map((project) => (
      <ProjectCard key={project.title} {...project} />
    ))}
  </section>
);
export default ProjectGrid;
