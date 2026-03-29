import React from "react";
import Button from "./Button";

function HeroSection({ title, subtitle, actionText, onAction }) {
  return (
    <section className="hero-section" id="home">
      <div className="hero-section__content">
        <h1>{title || "Welcome to my portfolio"}</h1>
        <p>
          {subtitle || "A place to showcase projects, skills, and journey."}
        </p>
        <Button variant="primary" onClick={onAction}>
          {actionText || "Explore More"}
        </Button>
      </div>
    </section>
  );
}

export default HeroSection;
