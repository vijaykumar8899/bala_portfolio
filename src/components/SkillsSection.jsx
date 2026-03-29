import React from "react";
import SkillCard from "./SkillCard";

function SkillsSection({ title, skills = [] }) {
  return (
    <section className="skills-section" id="skills">
      <h2>{title || "Skills"}</h2>
      <div className="skills-section__cards">
        {skills.map((skill, index) => (
          <SkillCard key={index} {...skill} />
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;
