"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, ExternalLink, Github, Server, Sparkles } from "lucide-react";
import type { ProjectData } from "../data/projects";

interface ProjectCardProps {
  project: ProjectData;
  hasScreenshot: boolean;
  totalProjects: number;
  onSelect: (project: ProjectData) => void;
}

export default function ProjectCard({
  project,
  hasScreenshot,
  totalProjects,
  onSelect,
}: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showScreenshot = hasScreenshot && !imageFailed;

  return (
    <article
      className={`project-card ${project.featured ? "project-card--featured" : ""}`}
    >
      {/* Cover Visual: Actual Screenshot or Clean Branded Fallback */}
      <div
        className="project-visual-box"
        style={!showScreenshot ? { background: project.accentTint } : undefined}
      >
        {showScreenshot ? (
          <Image
            src={project.screenshotPath}
            alt={project.screenshotAlt}
            fill
            sizes={
              project.featured
                ? "(max-width: 960px) 100vw, 640px"
                : "(max-width: 768px) 100vw, 580px"
            }
            priority={Boolean(project.featured)}
            className="project-cover-img"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="project-fallback-frame" aria-hidden="true">
            <div
              className="project-monogram"
              style={{
                borderColor: project.accentColor,
                color: project.accentColor,
              }}
            >
              <span>{project.monogram}</span>
            </div>
            <div className="project-fallback-meta">
              <span className="project-fallback-title">{project.name}</span>
              <span className="project-fallback-sub">Screenshot pending</span>
            </div>
          </div>
        )}

        <div className="project-visual-badges">
          <span className="project-index-pill">
            {project.number} {"//"} {String(totalProjects).padStart(2, "0")}
          </span>
          {project.featured && (
            <span className="project-flagship-pill">
              <Sparkles size={11} />
              <span>Flagship</span>
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="project-info">
        <div className="project-meta-top">
          <span className="project-category-tag">{project.categoryLabel}</span>
          <span className="project-status-pill">{project.status}</span>
        </div>

        <h3 className="project-title">{project.name}</h3>
        <p className="project-tagline-sub">{project.tagline}</p>

        <div className="project-detail-blocks">
          <div className="project-detail-block">
            <span className="project-detail-label">Problem</span>
            <p className="project-detail-text">{project.problemStatement}</p>
          </div>
          <div className="project-detail-block">
            <span className="project-detail-label">Contribution</span>
            <p className="project-detail-text">{project.contribution}</p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="project-tags" aria-label="Technology stack">
          {project.techStack.map((tech) => (
            <span key={tech} className="tech-badge">
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="project-card-actions">
          <button
            type="button"
            className="btn-details-trigger"
            onClick={() => onSelect(project)}
          >
            <span>Architecture &amp; Case Study</span>
            <ArrowUpRight size={14} />
          </button>

          <div className="project-external-links">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-repo-link btn-live-link"
                aria-label={`Open ${project.name} live demo`}
              >
                <ExternalLink size={14} />
                <span>Live Demo</span>
              </a>
            )}

            {project.apiUrl && (
              <a
                href={project.apiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-repo-link"
                aria-label={`Open ${project.name} backend API endpoint`}
              >
                <Server size={14} />
                <span>{project.apiLabel || "Backend API"}</span>
              </a>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-repo-link"
                aria-label={`Open ${project.name} repository on GitHub`}
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
