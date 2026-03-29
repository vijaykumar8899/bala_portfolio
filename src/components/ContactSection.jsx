import React, { useState } from "react";
import Button from "./Button";

function ContactSection({ title, email, socialLinks = [] }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setStatus({
        type: "error",
        message: "Please complete all fields before submitting.",
      });
      return;
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!validEmail) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setStatus({
      type: "success",
      message: "Message sent successfully. I will reply soon.",
    });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-title">
        <h2>{title || "Contact"}</h2>
      </div>
      <div className="contact-section__grid">
        <div className="contact-panel">
          <p>
            Let's connect about enterprise data engineering, Snowflake, dbt, or
            mentoring.
          </p>
          <div>
            <strong>Email</strong>
            <p>
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          </div>
          {socialLinks.length > 0 && (
            <div>
              <strong>Connect</strong>
              <div className="contact-section__social">
                {socialLinks.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
        <form onSubmit={handleSubmit}>
          <label>
            Name
            <input
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
            />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your email"
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="How can I help you?"
            />
          </label>
          <Button type="submit" variant="primary">
            Send Message
          </Button>
          {status.message && (
            <p
              className={
                status.type === "error" ? "status-error" : "status-success"
              }
            >
              {status.message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default ContactSection;
