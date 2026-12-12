import type { Project } from "@/data/projects";

const ProjectCard = ({ title, href, image, alt, description }: Project) => (
  <article className="feature">
    <img src={image} alt={alt} />
    <div className="copy">
      <h3>
        <a className="feature-btn" href={href}>
          {title}
        </a>
      </h3>
      <p>{description}</p>
    </div>
  </article>
);

export default ProjectCard;
