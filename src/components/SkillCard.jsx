import React from "react";
import SkillBar from "./SkillBar";

function SkillCard({ title, description, level }) {
  return (
    <div className="skill-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <SkillBar skill={title} level={level || 0} />
    </div>
  );
}

export default SkillCard;
