import React from "react";
import TimelineItem from "./TimelineItem";

function JourneySection({ title, items = [] }) {
  return (
    <section className="journey-section" id="journey">
      <h2>{title || "Journey"}</h2>
      <div className="journey-section__timeline">
        {items.map((item, index) => (
          <TimelineItem key={index} {...item} />
        ))}
      </div>
    </section>
  );
}

export default JourneySection;
