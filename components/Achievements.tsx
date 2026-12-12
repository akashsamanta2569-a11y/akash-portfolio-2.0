import {
  Award,
  CheckCircle,
  Code2,
  Flame,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";

interface Achievement {
  id: string;
  badge: string;
  metric: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  icon: typeof Trophy;
}

const ACHIEVEMENTS: Achievement[] = [
  {
    id: "sih-selection",
    badge: "Hackathon Recognition",
    metric: "Top Scorer",
    title: "Smart India Hackathon 2026 Internal Selection",
    organization: "Brainware University SIH Evaluation",
    period: "2026",
    description:
      "LandGuard AI qualified in the university's internal SIH 2026 screening with top-scoring evaluations for geospatial AI and encroachment detection.",
    icon: ShieldCheck,
  },
  {
    id: "unstop-potd",
    badge: "Problem Solving",
    metric: "30 Days",
    title: "Unstop Problem of the Day Streak",
    organization: "Unstop Competitive Track",
    period: "2026",
    description:
      "Completed the 30-Day Problem of the Day challenge on Unstop, solving daily algorithmic, data structures, and logical reasoning problems.",
    icon: Flame,
  },
  {
    id: "hackathons-sprints",
    badge: "Technical Sprints",
    metric: "Active",
    title: "University & External Hackathon Sprints",
    organization: "UIDAI, SIH & Inter-College Hackathons",
    period: "2024 — Present",
    description:
      "Building rapid engineering prototypes in team environments and presenting working systems to technical evaluation panels.",
    icon: Code2,
  },
  {
    id: "gfg-national-rank",
    badge: "National Standing",
    metric: "#47",
    title: "GeeksforGeeks Campus Mantri — 2026 Batch",
    organization: "GeeksforGeeks India",
    period: "2026 • Completed",
    description:
      "Achieved National Rank #47 in the 2026 Campus Mantri batch for contributions to university coding drives and technical outreach (following an earlier Level-1 milestone of #217 out of 1,600+ ambassadors).",
    icon: Trophy,
  },
  {
    id: "gsa-winner",
    badge: "Competition Winner",
    metric: "1 of 10",
    title: "Google Ambassador Fun-Meet Challenge",
    organization: "Google Student Ambassador Program",
    period: "2026",
    description:
      "Recognized as one of ten selected national winners in the Google Ambassador fun-meet challenge for problem solving and community engagement.",
    icon: Award,
  },
  {
    id: "gsa-connector-2027",
    badge: "Regional Selection",
    metric: "2027",
    title: "Google Student Ambassador West Bengal Connector",
    organization: "Google Student Ambassador Program",
    period: "2027",
    description:
      "Designated as Google Student Ambassador West Bengal Connector 2027 alongside prior 2026 Google Student Ambassador selection.",
    icon: Sparkles,
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="achievements-section">
      <div className="wrap section-pad">
        {/* Section Header */}
        <div className="section-head">
          <div>
            <span className="section-eyebrow">HONORS &amp; RECOGNITION // 04</span>
            <h2 className="section-heading">
              Technical &amp; Verified <br />
              <span className="heading-italic">Milestones.</span>
            </h2>
          </div>
          <p className="section-head-desc">
            Verified hackathon recognitions, coding consistency streaks, and competitive ambassador standings.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="achievements-grid">
          {ACHIEVEMENTS.map((ach) => {
            const Icon = ach.icon;
            return (
              <div key={ach.id} className="achievement-card">
                <div className="achievement-header">
                  <span className="achievement-badge-pill">{ach.badge}</span>
                  <div className="achievement-metric">{ach.metric}</div>
                </div>

                <div className="achievement-title-row">
                  <div className="achievement-icon-box">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="achievement-title">{ach.title}</h3>
                    <div className="achievement-org">
                      {ach.organization} • {ach.period}
                    </div>
                  </div>
                </div>

                <p className="achievement-desc">{ach.description}</p>

                <div className="achievement-footer">
                  <span className="verified-tag">
                    <CheckCircle size={13} />
                    <span>Verified Milestone</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
