import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Download,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Terminal,
} from "lucide-react";
import { PROFILE } from "../data/profile";

interface AboutProps {
  resumePath?: string | null;
}

export default function About({ resumePath }: AboutProps) {
  return (
    <section id="about" className="about-section">
      <div className="wrap section-pad">
        <div className="about-grid">
          {/* Left Visual Editorial Column */}
          <div className="about-visual-column">
            <div className="about-art-card">
              <div className="art-badge-top">
                <span>IDENTITY // 2027</span>
                <span className="art-badge-dot" />
              </div>

              <div className="art-centerpiece">
                <div className="art-photo-frame">
                  <Image
                    src="/akash-profile.jpg"
                    alt={`${PROFILE.name} — ${PROFILE.roleTitle}`}
                    width={400}
                    height={400}
                    priority
                    className="art-real-photo"
                  />
                  <div className="art-photo-overlay" />
                </div>

                <div className="art-orbit-ring ring-1" />
                <div className="art-orbit-ring ring-2" />
                <div className="art-satellite" />
              </div>

              <div className="art-caption-box">
                <div className="art-caption-row">
                  <span className="art-caption-title">{PROFILE.name}</span>
                  <span className="art-verified-badge" title="Verified Profile">
                    <CheckCircle2 size={15} />
                  </span>
                </div>
                <span className="art-caption-sub">AI &amp; ML Student • Backend Developer</span>
              </div>
            </div>

            {/* Quick Fact Badges */}
            <div className="about-facts-list">
              <div className="fact-item">
                <GraduationCap size={16} className="fact-icon" />
                <div>
                  <div className="fact-label">ACADEMIC FOUNDATION</div>
                  <div className="fact-val">
                    {PROFILE.education.degree} • {PROFILE.education.institution} ({PROFILE.education.period})
                  </div>
                </div>
              </div>
              <div className="fact-item">
                <MapPin size={16} className="fact-icon" />
                <div>
                  <div className="fact-label">LOCATION &amp; REACH</div>
                  <div className="fact-val">{PROFILE.location} • Remote &amp; Hybrid Availability</div>
                </div>
              </div>
              <div className="fact-item">
                <Terminal size={16} className="fact-icon" />
                <div>
                  <div className="fact-label">ENGINEERING FOCUS</div>
                  <div className="fact-val">Backend APIs, Applied ML, Data Pipelines</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Story Column */}
          <div className="about-content-column">
            <span className="section-eyebrow">ABOUT ME // 01</span>

            <h2 className="section-heading">
              Curious by nature.<br />
              <span className="heading-italic">Builder</span> by choice.
            </h2>

            <div className="about-prose">
              <p className="lead-paragraph">
                I am pursuing a {PROFILE.education.degree} at {PROFILE.education.institution} (
                {PROFILE.education.period}), focused on backend engineering, applied machine learning,
                and practical full-stack software systems.
              </p>

              <p>
                From building regression-driven valuation APIs and cognitive caregiver platforms to
                geospatial hackathon prototypes and data analytics dashboards, I prioritize clean
                architecture, predictable data pipelines, and software that solves real problems.
              </p>

              <p>
                Alongside engineering, I contribute to technical developer ecosystems through
                student ambassador programs and peer coding initiatives while sharpening my
                foundations in algorithms, backend design, and machine learning.
              </p>
            </div>

            {/* Milestones Grid */}
            <div className="about-highlights-grid">
              <div className="highlight-box">
                <div className="highlight-header">
                  <Award size={16} className="highlight-icon" />
                  <span className="highlight-tag">GFG BATCH 2026</span>
                </div>
                <div className="highlight-value">#47</div>
                <div className="highlight-desc">
                  GeeksforGeeks Campus Mantri National Rank (Level-1 milestone: #217 / 1,600+)
                </div>
              </div>

              <div className="highlight-box">
                <div className="highlight-header">
                  <Terminal size={16} className="highlight-icon" />
                  <span className="highlight-tag">CHALLENGE</span>
                </div>
                <div className="highlight-value">30 Days</div>
                <div className="highlight-desc">Completed Unstop Problem of the Day streak</div>
              </div>

              <div className="highlight-box">
                <div className="highlight-header">
                  <HeartHandshake size={16} className="highlight-icon" />
                  <span className="highlight-tag">LEADERSHIP</span>
                </div>
                <div className="highlight-value">1 of 10</div>
                <div className="highlight-desc">Winners in Google Ambassador Fun-Meet Challenge</div>
              </div>
            </div>

            <div className="about-footer-actions">
              <a href="#projects" className="btn btn-primary">
                <span>Explore Projects</span>
                <ArrowUpRight size={16} />
              </a>
              {resumePath && (
                <a
                  href={resumePath}
                  download
                  className="btn btn-secondary"
                >
                  <Download size={16} />
                  <span>Download Résumé</span>
                </a>
              )}
              <a
                href="https://github.com/akashsamanta2569-a11y"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
