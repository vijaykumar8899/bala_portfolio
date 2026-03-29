import React from "react";

function AboutSection({ title, description }) {
  return (
    <section className="about-section" id="about">
      <div className="about-section__container">
        <h2>{title || "About Me"}</h2>
        <p>
          {description ||
            "I build thoughtful user experiences and web applications using modern frontend technology."}
        </p>
      </div>
    </section>
  );
}

export default AboutSection;
