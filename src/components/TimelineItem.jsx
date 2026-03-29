import React from "react";

function TimelineItem({ title, date, description }) {
  return (
    <article className="timeline-item">
      <div className="timeline-item__marker" />
      <div className="timeline-item__details">
        <h3>{title}</h3>
        <time>{date}</time>
        <p>{description}</p>
      </div>
    </article>
  );
}

export default TimelineItem;
