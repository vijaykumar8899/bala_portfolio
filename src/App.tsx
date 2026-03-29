import { useMemo } from "react";
import Layout from "./components/Layout";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import JourneySection from "./components/JourneySection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import TeachingSection from "./components/TeachingSection";
import ContactSection from "./components/ContactSection";
import "./App.css";

function App() {
  const journeyItems = useMemo(
    () => [
      {
        title: "Senior Data Engineer – Snowflake Center of Excellence",
        date: "2023 – Present",
        description:
          "Leading Snowflake architecture, migration strategy, and modern data platform design for enterprise analytics.",
      },
      {
        title: "Data Warehouse Architect – Snowflake Migration",
        date: "2020 – 2023",
        description:
          "Delivered end-to-end Snowflake solutions with dbt orchestration, data modeling, and performance tuning.",
      },
      {
        title: "Oracle Data Engineer & ETL Lead",
        date: "2014 – 2020",
        description:
          "Built large-scale Oracle ETL pipelines, optimized SQL workloads, and supported analytics for enterprise teams.",
      },
      {
        title: "Oracle Developer",
        date: "2010 – 2014",
        description:
          "Implemented database schemas, PL/SQL procedures, and reporting solutions for mission-critical systems.",
      },
    ],
    [],
  );

  const skills = useMemo(
    () => [
      {
        title: "Snowflake",
        description:
          "Cloud-native data platform design, security, and optimization.",
        level: 0.95,
      },
      {
        title: "Oracle",
        description:
          "Enterprise data warehousing, PL/SQL, and performance tuning.",
        level: 0.9,
      },
      {
        title: "dbt",
        description:
          "Transformations, version control, and analytics engineering workflows.",
        level: 0.88,
      },
      {
        title: "Python / PySpark",
        description:
          "Data engineering pipelines, automation, ML preparation, and transformation logic.",
        level: 0.85,
      },
      {
        title: "SQL",
        description:
          "Advanced query design, optimization, and cross-platform analytics.",
        level: 0.9,
      },
    ],
    [],
  );

  const projects = useMemo(
    () => [
      {
        title: "Snowflake Analytics Platform",
        description:
          "Designed a reusable Snowflake data warehouse with dbt models, automated ingestion, and BI-ready datasets.",
        tags: ["Snowflake", "dbt", "Python"],
        link: "https://github.com/",
      },
      {
        title: "Oracle to Snowflake Migration",
        description:
          "Migrated legacy Oracle ETL pipelines to Snowflake and modernized analytics across reporting teams.",
        tags: ["Oracle", "Snowflake", "Data Migration"],
        link: "https://github.com/",
      },
      {
        title: "PySpark Data Mesh Pipeline",
        description:
          "Built a fault-tolerant PySpark pipeline for streaming ingestion and curated analytics datasets.",
        tags: ["PySpark", "AWS", "ETL"],
        link: "https://github.com/",
      },
    ],
    [],
  );

  const courses = useMemo(
    () => [
      {
        title: "Snowflake Fundamentals",
        provider: "Corporate Training",
        dates: "2024",
        description:
          "Hands-on course covering Snowflake architecture, data loading, security, and query optimization.",
      },
      {
        title: "dbt Analytics Engineering",
        provider: "Online Workshop",
        dates: "2023",
        description:
          "Delivered a practice-based curriculum for dbt modeling, testing, and deployment patterns.",
      },
      {
        title: "Python for Data Engineering",
        provider: "Internal Bootcamp",
        dates: "2022",
        description:
          "Taught Python and PySpark workflows for ETL automation and data transformation.",
      },
    ],
    [],
  );

  const socialLinks = useMemo(
    () => [
      { href: "https://github.com/", label: "GitHub" },
      { href: "https://linkedin.com/", label: "LinkedIn" },
      { href: "mailto:hello@example.com", label: "Email" },
    ],
    [],
  );

  return (
    <Layout>
      <HeroSection
        title="Data Engineering Leader — Oracle to Snowflake"
        subtitle="15 years of experience building enterprise analytics platforms and teaching the next generation of engineers."
        actionText="View Projects"
        onAction={() =>
          document
            .getElementById("projects")
            ?.scrollIntoView({ behavior: "smooth" })
        }
      />
      <AboutSection
        title="About Me"
        description="Experienced data engineer with 15 years of enterprise experience, including 10 years in Oracle and 5 years in Snowflake. I combine platform engineering, analytics delivery, and teaching to help teams accelerate data adoption."
      />
      <JourneySection title="Journey" items={journeyItems} />
      <SkillsSection title="Skills" skills={skills} />
      <ProjectsSection title="Projects" projects={projects} />
      <TeachingSection title="Teaching" courses={courses} />
      <ContactSection
        title="Contact"
        email="hello@example.com"
        socialLinks={socialLinks}
      />
    </Layout>
  );
}

export default App;
