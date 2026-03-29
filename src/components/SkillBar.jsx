import React from "react";

function SkillBar({ skill, level = 0 }) {
  return (
    <div className="skill-bar">
      <div className="skill-bar__label">
        <span>{skill}</span>
        <span>{Math.round(level * 100)}%</span>
      </div>
      <div className="skill-bar__track">
        <div
          className="skill-bar__fill"
          style={{ width: `${Math.round(level * 100)}%` }}
        />
      </div>
    </div>
  );
}

export default SkillBar;
