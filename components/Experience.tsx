"use client";

import { useState } from "react";
import { Calendar, CheckCircle2, ExternalLink, Sparkles } from "lucide-react";
import { PROFILE } from "../data/profile";

interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: "ambassador" | "leadership" | "community";
  typeLabel: string;
  badge?: string;
  description: string;
  highlights: string[];
  disclaimer?: string;
  communityUrl?: string;
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: "gsa-wb-2027",
    role: "Google Student Ambassador West Bengal Connector 2027",
    organization: "Google Student Ambassador Program",
    period: "2027",
    type: "ambassador",
    typeLabel: "Regional Connector",
    badge: "Confirmed 2027 Role",
    description:
      "Designated as Google Student Ambassador West Bengal Connector 2027 to support regional student developer outreach and campus coordination.",
    highlights: [
      "Connecting student developer communities across West Bengal institutions.",
      "Supporting campus awareness around Google developer tools and learning pathways.",
    ],
    disclaimer: "Student Ambassador community role. Not an employee of Google.",
  },
  {
    id: "gsa-2026",
    role: "Google Student Ambassador",
    organization: "Google Student Ambassador Program (India)",
    period: "2026",
    type: "ambassador",
    typeLabel: "Student Ambassador",
    badge: "Top 10 Challenge Winner",
    description:
      "Selected for the Google Student Ambassador program in India to foster developer culture and organize student-led technical sessions on Google AI tools.",
    highlights: [
      "Organized Gemini and Nano Banana themed student workshops and sessions.",
      "Recognized as one of ten national winners in the Google Ambassador fun-meet challenge.",
    ],
    disclaimer: "Student Ambassador community role. Not an employee of Google.",
  },
  {
    id: "gfg",
    role: "GeeksforGeeks Campus Mantri",
    organization: "GeeksforGeeks • Brainware University Representative",
    period: "2026 • Completed",
    type: "ambassador",
    typeLabel: "Campus Mantri",
    badge: "National Rank #47 (2026 Batch)",
    description:
      "Completed tenure representing Brainware University as GeeksforGeeks Campus Mantri, promoting coding contests, DSA preparation, and technical skill growth.",
    highlights: [
      "Achieved National Rank #47 in the GeeksforGeeks Campus Mantri 2026 batch.",
      "Earlier milestone: reached Level-1 rank #217 among 1,600+ ambassadors nationwide.",
      "Qualified for and received the official GeeksforGeeks Campus Mantri welcome kit.",
    ],
    disclaimer: "Completed campus leadership role. Not an employee of GeeksforGeeks.",
  },
  {
    id: "iit-kgp",
    role: "Campus Ambassador — Kshitij 2027",
    organization: "IIT Kharagpur • Techno-Management Fest",
    period: "2027 Campaign",
    type: "ambassador",
    typeLabel: "Outreach Ambassador",
    badge: "Campus Outreach",
    description:
      "Selected as Campus Ambassador supporting student outreach and workshop participation for Kshitij, the annual techno-management symposium of IIT Kharagpur.",
    highlights: [
      "Connected university peers with technical workshops, robotics challenges, and flagship events.",
      "Facilitated registrations and inter-college participation drives.",
    ],
    disclaimer: "External outreach ambassador. Not an IIT Kharagpur student or employee.",
  },
  {
    id: "campusx-community",
    role: "Founder & Organizer — CampusX",
    organization: "CampusX • Cross-University Student Community",
    period: "Ongoing",
    type: "community",
    typeLabel: "Community Initiative",
    badge: "Volunteer-Led",
    description:
      "Coordinating CampusX, a volunteer cross-university student group sharing vetted hackathons, workshops, and coding sprint updates across colleges.",
    highlights: [
      "Surfacing relevant hackathons and coding contests including Unstop and Matiks sprints.",
      "Encouraging inter-college team formation and peer collaboration.",
    ],
    communityUrl: PROFILE.communityUrl,
  },
  {
    id: "cyber-club",
    role: "Member & Technical Contributor",
    organization: "University Technical Community • Cyber Club",
    period: "2024 — Present",
    type: "leadership",
    typeLabel: "Campus Community",
    badge: "Active Contributor",
    description:
      "Active member of the campus Cyber Club contributing to peer learning sessions on Linux, cybersecurity fundamentals, and backend scripting.",
    highlights: [
      "Participated in peer technical study circles and hackathon prep sessions.",
      "Supported student-run technical events on campus.",
    ],
  },
];

export default function Experience() {
  const [filter, setFilter] = useState<"all" | "ambassador" | "community" | "leadership">("all");

  const filteredExperiences =
    filter === "all"
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.type === filter);

  return (
    <section id="experience" className="experience-section">
      <div className="wrap section-pad">
        {/* Section Header */}
        <div className="section-head">
          <div>
            <span className="section-eyebrow">EXPERIENCE &amp; LEADERSHIP // 05</span>
            <h2 className="section-heading">
              Experience &amp; <br />
              <span className="heading-italic">Leadership.</span>
            </h2>
          </div>
          <p className="section-head-desc">
            Concise record of student ambassador programs, campus leadership, and volunteer community coordination.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="filter-pill-row" role="group" aria-label="Filter experience by type">
          <button
            type="button"
            className={`filter-pill ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
            aria-pressed={filter === "all"}
          >
            All Roles ({EXPERIENCES.length})
          </button>
          <button
            type="button"
            className={`filter-pill ${filter === "ambassador" ? "active" : ""}`}
            onClick={() => setFilter("ambassador")}
            aria-pressed={filter === "ambassador"}
          >
            Ambassadorships ({EXPERIENCES.filter((e) => e.type === "ambassador").length})
          </button>
          <button
            type="button"
            className={`filter-pill ${filter === "community" ? "active" : ""}`}
            onClick={() => setFilter("community")}
            aria-pressed={filter === "community"}
          >
            CampusX Community
          </button>
          <button
            type="button"
            className={`filter-pill ${filter === "leadership" ? "active" : ""}`}
            onClick={() => setFilter("leadership")}
            aria-pressed={filter === "leadership"}
          >
            University Clubs
          </button>
        </div>

        {/* Vertical Timeline */}
        <div className="timeline-container">
          <div className="timeline-spine" />

          <div className="timeline-items">
            {filteredExperiences.map((exp, index) => (
              <div key={exp.id} className="timeline-item">
                <div className="timeline-node">
                  <div className="node-dot" />
                  <span className="node-index">{String(index + 1).padStart(2, "0")}</span>
                </div>

                <div className="timeline-card">
                  <div className="card-top-row">
                    <div className="card-primary-meta">
                      <span className="card-type-tag">{exp.typeLabel}</span>
                      <div className="card-period">
                        <Calendar size={13} />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    {exp.badge && (
                      <span className="card-honor-badge">
                        <Sparkles size={12} />
                        <span>{exp.badge}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="card-role-title">{exp.role}</h3>
                  <div className="card-org-name">{exp.organization}</div>

                  <p className="card-description">{exp.description}</p>

                  <div className="card-highlights-list">
                    {exp.highlights.map((item, hIdx) => (
                      <div key={hIdx} className="highlight-bullet">
                        <CheckCircle2 size={15} className="bullet-check" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {exp.communityUrl && (
                    <div className="card-community-action">
                      <a
                        href={exp.communityUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-repo-link"
                        aria-label="View CampusX community"
                      >
                        <ExternalLink size={13} />
                        <span>View Community</span>
                      </a>
                    </div>
                  )}

                  {exp.disclaimer && (
                    <div className="card-disclaimer">
                      <span className="disclaimer-label">Note:</span> {exp.disclaimer}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
