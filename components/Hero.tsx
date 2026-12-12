import { ArrowDownRight, ArrowUpRight, Code2, Cpu, Download, Sparkles, Terminal } from "lucide-react";
import ThreeHero from "./ThreeHero";
import { PROFILE } from "../data/profile";

interface HeroProps {
  resumePath?: string | null;
}

export default function Hero({ resumePath }: HeroProps) {
  return (
    <section id="top" className="hero-section wrap">
      {/* Top Meta Eyebrow */}
      <div className="hero-eyebrow">
        <span className="live-pill">
          <span className="live-dot" aria-hidden="true" />
          <span className="live-label">{PROFILE.heroAvailability}</span>
        </span>
        <span className="eyebrow-separator" aria-hidden="true" />
        <span className="eyebrow-detail">
          {PROFILE.education.shortDegree.toUpperCase()} • {PROFILE.education.institution.toUpperCase()} • 2025–2029
        </span>
        <span className="eyebrow-separator hide-mobile" aria-hidden="true" />
        <span className="eyebrow-badge hide-mobile">PORTFOLIO</span>
      </div>

      {/* Main Grid: Left Copy & Right 3D Art */}
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="hero-tag">
            <Sparkles size={13} className="hero-tag-icon" aria-hidden="true" />
            <span>{PROFILE.name.toUpperCase()}</span>
          </div>

          <h1 className="hero-heading">
            Building Ideas Into <br />
            <span className="hero-emphasis">Intelligent Experiences.</span>
          </h1>

          <div className="hero-subtitle-box">
            <p className="hero-subtitle">
              <span className="role-segment">AI &amp; ML Student</span>
              <span className="role-sep" aria-hidden="true">|</span>
              <span className="role-segment">Backend Developer</span>
              <span className="role-sep" aria-hidden="true">|</span>
              <span className="role-segment">Creative Problem Solver</span>
            </p>
          </div>

          <p className="hero-description">
            Engineering backend APIs, applied machine learning workflows, and full-stack software
            systems with Python, FastAPI, and Next.js. Based in {PROFILE.location}.
          </p>

          {/* Primary CTAs */}
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore My Work</span>
              <ArrowDownRight size={17} />
            </a>
            {resumePath && (
              <a href={resumePath} download className="btn btn-secondary">
                <Download size={16} />
                <span>Download Résumé</span>
              </a>
            )}
            <a href="#contact" className="btn btn-secondary">
              <span>Let&apos;s Connect</span>
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* Core Tech Strip */}
          <div className="hero-tech-strip">
            <span className="tech-strip-label">CORE FOCUS:</span>
            <div className="tech-strip-items">
              <span className="tech-pill">
                <Terminal size={12} aria-hidden="true" />
                <span>FastAPI &amp; Python</span>
              </span>
              <span className="tech-pill">
                <Cpu size={12} aria-hidden="true" />
                <span>Applied AI / ML</span>
              </span>
              <span className="tech-pill">
                <Code2 size={12} aria-hidden="true" />
                <span>Next.js &amp; TypeScript</span>
              </span>
            </div>
          </div>
        </div>

        {/* 3D Art Column */}
        <div className="hero-art-container">
          <div className="hero-art-backdrop" aria-hidden="true" />
          <ThreeHero />
        </div>
      </div>

      {/* Hero Bottom Banner */}
      <div className="hero-footer-bar">
        <div className="hero-footer-left">
          <span>WEST BENGAL, INDIA</span>
          <span className="bar-star" aria-hidden="true">✳</span>
          <span>PYTHON &amp; FASTAPI</span>
          <span className="bar-star" aria-hidden="true">✳</span>
          <span>APPLIED AI &amp; BACKEND SYSTEMS</span>
        </div>
        <a href="#projects" className="hero-scroll-cue">
          <span>VIEW PROJECTS</span>
          <ArrowDownRight size={15} className="scroll-arrow-anim" />
        </a>
      </div>
    </section>
  );
}
