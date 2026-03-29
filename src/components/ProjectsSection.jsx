import React from "react";
import ProjectCard from "./ProjectCard";

function ProjectsSection({ title, projects = [] }) {
  return (
    <section className="projects-section" id="projects">
      <h2>{title || "Projects"}</h2>
      <div className="projects-section__grid">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
