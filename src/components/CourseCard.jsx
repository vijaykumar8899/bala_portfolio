import React from "react";

function CourseCard({ title, provider, dates, description }) {
  return (
    <article className="course-card">
      <h3>{title}</h3>
      <p className="course-card__meta">
        <span>{provider}</span>
        <span>{dates}</span>
      </p>
      <p>{description}</p>
    </article>
  );
}

export default CourseCard;
