import React from "react";

function ProjectCard({ title, description, link, tags = [] }) {
  return (
    <article className="project-card">
      <div className="project-card__header">
        <h3>{title}</h3>
        {link && (
          <a href={link} target="_blank" rel="noreferrer">
            View
          </a>
        )}
      </div>
      <p>{description}</p>
      <div className="project-card__tags">
        {tags.map((tag, index) => (
          <span key={index} className="project-card__tag">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default ProjectCard;
