"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle,
  ExternalLink,
  Github,
  Server,
  X,
} from "lucide-react";
import { PROJECTS, type ProjectData } from "../data/projects";
import { PROFILE } from "../data/profile";
import ProjectCard from "./ProjectCard";

interface ProjectsProps {
  existingScreenshots: Record<string, boolean>;
}

type ProjectFilter = "all" | "ai" | "backend" | "hackathon";

function matchesFilter(project: ProjectData, filter: ProjectFilter): boolean {
  if (filter === "all") return true;
  if (filter === "ai") return project.category === "ai";
  if (filter === "backend") {
    return (
      project.category === "backend" ||
      project.techStack.includes("FastAPI") ||
      project.techStack.includes("Flask")
    );
  }
  if (filter === "hackathon") return project.category === "hackathon";
  return true;
}

export default function Projects({ existingScreenshots }: ProjectsProps) {
  const [activeTab, setActiveTab] = useState<ProjectFilter>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const filterCounts = useMemo(
    () => ({
      all: PROJECTS.length,
      ai: PROJECTS.filter((p) => matchesFilter(p, "ai")).length,
      backend: PROJECTS.filter((p) => matchesFilter(p, "backend")).length,
      hackathon: PROJECTS.filter((p) => matchesFilter(p, "hackathon")).length,
    }),
    []
  );

  const filteredProjects = useMemo(
    () => PROJECTS.filter((p) => matchesFilter(p, activeTab)),
    [activeTab]
  );

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const githubProfile = "https://github.com/akashsamanta2569-a11y";

  return (
    <section id="projects" className="projects-section">
      <div className="wrap section-pad">
        {/* Section Header */}
        <div className="section-head">
          <div>
            <span className="section-eyebrow">ENGINEERING WORK // 02</span>
            <h2 className="section-heading">
              Selected <br />
              <span className="heading-italic">Projects.</span>
            </h2>
          </div>
          <p className="section-head-desc">
            Applied machine learning systems, backend APIs, and data engineering builds engineered for practical utility and clean architecture.
          </p>
        </div>

        {/* Dynamic Filter Controls */}
        <div className="filter-pill-row" role="group" aria-label="Filter projects by category">
          <button
            type="button"
            className={`filter-pill ${activeTab === "all" ? "active" : ""}`}
            onClick={() => setActiveTab("all")}
            aria-pressed={activeTab === "all"}
          >
            All Work ({filterCounts.all})
          </button>
          <button
            type="button"
            className={`filter-pill ${activeTab === "ai" ? "active" : ""}`}
            onClick={() => setActiveTab("ai")}
            aria-pressed={activeTab === "ai"}
          >
            AI &amp; ML ({filterCounts.ai})
          </button>
          <button
            type="button"
            className={`filter-pill ${activeTab === "backend" ? "active" : ""}`}
            onClick={() => setActiveTab("backend")}
            aria-pressed={activeTab === "backend"}
          >
            Backend &amp; APIs ({filterCounts.backend})
          </button>
          <button
            type="button"
            className={`filter-pill ${activeTab === "hackathon" ? "active" : ""}`}
            onClick={() => setActiveTab("hackathon")}
            aria-pressed={activeTab === "hackathon"}
          >
            Hackathons ({filterCounts.hackathon})
          </button>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={{
                ...project,
                number: String(index + 1).padStart(2, "0"),
              }}
              hasScreenshot={Boolean(existingScreenshots[project.screenshotPath])}
              totalProjects={filteredProjects.length}
              onSelect={setSelectedProject}
            />
          ))}
        </div>

        {/* Global GitHub Link Banner */}
        <div className="projects-footer-cta">
          <span>Explore additional repositories, experiments, and coursework on GitHub.</span>
          <a
            href={githubProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <Github size={16} />
            <span>{PROFILE.name.split(" ")[0]}&apos;s GitHub</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

      {/* Interactive Project Architecture Modal */}
      {selectedProject && (
        <div
          className="project-modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div
            className="project-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="modal-index">
                  PROJECT {selectedProject.number} {"//"} {selectedProject.status.toUpperCase()}
                </span>
                <h3 id="modal-project-title" className="modal-title">
                  {selectedProject.name}
                </h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              {existingScreenshots[selectedProject.screenshotPath] && (
                <Image
                  src={selectedProject.screenshotPath}
                  alt={selectedProject.screenshotAlt}
                  width={1600}
                  height={900}
                  sizes="(max-width: 768px) 90vw, 720px"
                  className="project-detail-screenshot"
                />
              )}
              <div className="modal-section">
                <h4>Problem Statement</h4>
                <p>{selectedProject.problemStatement}</p>
              </div>

              <div className="modal-section">
                <h4>Personal Contribution</h4>
                <p>{selectedProject.contribution}</p>
              </div>

              <div className="modal-section">
                <h4>System Overview</h4>
                <p>{selectedProject.extendedOverview}</p>
              </div>

              <div className="modal-section">
                <h4>Key Capabilities &amp; Features</h4>
                <ul className="modal-features-list">
                  {selectedProject.keyFeatures.map((feat, i) => (
                    <li key={i}>
                      <CheckCircle size={15} className="feature-check" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h4>Technology Stack</h4>
                <div className="modal-tech-grid">
                  {selectedProject.techStack.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(selectedProject.liveUrl || selectedProject.apiUrl || selectedProject.repoUrl) && (
                <div className="modal-footer-cta">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <ExternalLink size={16} />
                      <span>Open Live Demo</span>
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                  {selectedProject.apiUrl && (
                    <a
                      href={selectedProject.apiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                    >
                      <Server size={16} />
                      <span>{selectedProject.apiLabel || "Backend API"}</span>
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <Github size={16} />
                      <span>View Repository on GitHub</span>
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
