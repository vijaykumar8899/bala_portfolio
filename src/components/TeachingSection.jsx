import React from "react";
import CourseCard from "./CourseCard";

function TeachingSection({ title, courses = [] }) {
  return (
    <section className="teaching-section" id="teaching">
      <h2>{title || "Teaching"}</h2>
      <div className="teaching-section__list">
        {courses.map((course, index) => (
          <CourseCard key={index} {...course} />
        ))}
      </div>
    </section>
  );
}

export default TeachingSection;
