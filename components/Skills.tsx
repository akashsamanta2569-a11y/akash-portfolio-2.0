"use client";

import { useState } from "react";
import { Code2, Cpu, Database, Layout, Server, Wrench } from "lucide-react";

interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Code2;
  items: string[];
  description: string;
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Core syntax & algorithms",
    icon: Code2,
    items: ["Python", "C", "C++", "JavaScript", "TypeScript", "SQL"],
    description:
      "Python for backend APIs and ML pipelines; C/C++ for systems and data structures; TypeScript and JavaScript for full-stack web interfaces.",
  },
  {
    id: "backend",
    title: "Backend Engineering",
    subtitle: "APIs & server architecture",
    icon: Server,
    items: ["FastAPI", "Flask", "RESTful APIs", "JWT Authentication", "Middleware", "Pydantic"],
    description:
      "Designing typed RESTful endpoints in FastAPI and Flask with JWT authentication, schema validation, and modular service layers.",
  },
  {
    id: "frontend",
    title: "Frontend & UI Systems",
    subtitle: "Client interfaces & tooling",
    icon: Layout,
    items: ["Next.js", "React", "Streamlit", "HTML5 / CSS3", "Responsive Design"],
    description:
      "Building responsive, accessible web applications with Next.js App Router, React, and Streamlit for ML model demos.",
  },
  {
    id: "databases",
    title: "Databases & Storage",
    subtitle: "Relational & document stores",
    icon: Database,
    items: ["PostgreSQL", "MongoDB", "SQLite", "Supabase", "SQLAlchemy", "Data Modeling"],
    description:
      "Schema modeling, ORM queries with SQLAlchemy, and persistence across PostgreSQL, SQLite, MongoDB, and Supabase.",
  },
  {
    id: "aiml",
    title: "AI & Machine Learning",
    subtitle: "Data science & models",
    icon: Cpu,
    items: [
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "OpenCV",
      "TensorFlow Lite",
      "Edge Impulse",
    ],
    description:
      "Supervised modeling with Scikit-learn, tabular data pipelines with Pandas and NumPy, computer vision in OpenCV, and embedded model inference.",
  },
  {
    id: "tools",
    title: "Developer Tools & Platforms",
    subtitle: "Workflow & infrastructure",
    icon: Wrench,
    items: ["Git", "GitHub", "VS Code", "Docker", "Google Cloud Fundamentals", "Linux CLI"],
    description:
      "Version control workflows, containerization with Docker, cloud fundamentals, and Linux command-line tooling.",
  },
];

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState<string>("all");

  const filtered =
    activeGroup === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeGroup);

  return (
    <section id="skills" className="skills-section">
      <div className="wrap section-pad">
        {/* Section Header */}
        <div className="section-head">
          <div>
            <span className="section-eyebrow">CAPABILITIES // 03</span>
            <h2 className="section-heading">
              Technical <br />
              <span className="heading-italic">Toolkit.</span>
            </h2>
          </div>
          <p className="section-head-desc">
            Organized by engineering discipline. Only verified technologies actively used across projects and prototypes.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="filter-pill-row" role="group" aria-label="Filter skills by discipline">
          <button
            type="button"
            className={`filter-pill ${activeGroup === "all" ? "active" : ""}`}
            onClick={() => setActiveGroup("all")}
            aria-pressed={activeGroup === "all"}
          >
            All Disciplines ({SKILL_CATEGORIES.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter-pill ${activeGroup === cat.id ? "active" : ""}`}
              onClick={() => setActiveGroup(cat.id)}
              aria-pressed={activeGroup === cat.id}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="skills-cards-grid">
          {filtered.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div key={cat.id} className="skill-category-card">
                <div className="skill-card-header">
                  <div className="skill-card-icon-box">
                    <Icon size={20} />
                  </div>
                  <div>
                    <span className="skill-card-num">
                      {String(idx + 1).padStart(2, "0")} {"//"} DOMAIN
                    </span>
                    <h3 className="skill-card-title">{cat.title}</h3>
                    <div className="skill-card-subtitle">{cat.subtitle}</div>
                  </div>
                </div>

                <p className="skill-card-desc">{cat.description}</p>

                <div className="skill-pills-wrap">
                  {cat.items.map((skill) => (
                    <div key={skill} className="skill-item-pill">
                      <span className="skill-pill-bullet" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
