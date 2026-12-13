import {
  Award,
  CheckCircle,
  Code2,
  ExternalLink,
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
  outcome: string;
  description: string;
  icon: typeof Trophy;
  certificateFile?: string;
  evidence?: string;
}

interface AchievementsProps {
  existingCertificates?: Record<string, boolean>;
}

const ACHIEVEMENTS: Achievement[] = [
  {
    id: "sih-selection",
    badge: "Hackathon Recognition",
    metric: "Selected",
    title: "Smart India Hackathon 2026 Internal Selection",
    organization: "Brainware University SIH Evaluation",
    period: "2026",
    outcome: "Advanced from internal selection",
    description:
      "Team BWU LandGuard AI advanced from the university's internal SIH 2026 screening.",
    icon: ShieldCheck,
    evidence: "https://in.linkedin.com/in/prastuti-porel-5173b737b",
  },
  {
    id: "unstop-potd",
    badge: "Problem Solving",
    metric: "30 Days",
    title: "Unstop Problem of the Day Streak",
    organization: "Unstop Competitive Track",
    period: "2026",
    outcome: "30-day daily challenge completion",
    description:
      "Completed the 30-Day Problem of the Day challenge on Unstop, solving daily algorithmic, data structures, and logical reasoning problems.",
    icon: Flame,
  },
  {
    id: "iit-bombay-zerocode",
    badge: "Coding Challenge",
    metric: "Techfest",
    title: "ZeroCode | Vibe Coding Challenge | Techfest, IIT Bombay",
    organization: "Indian Institute of Technology (IIT), Bombay",
    period: "Date not listed",
    outcome: "Certificate of Participation",
    description:
      "Participated in the ZeroCode Vibe Coding Challenge hosted by Techfest, IIT Bombay via Unstop.",
    icon: Code2,
    certificateFile: "/certificates/iit-bombay-zerocode.webp",
  },
  {
    id: "cosmohack1",
    badge: "Hackathon",
    metric: "Participant",
    title: "Cosmohack1",
    organization: "Sourcify community (via Unstop)",
    period: "Date not listed",
    outcome: "Certificate of Participation",
    description:
      "Participated in the Cosmohack1 event organized by Sourcify community on Unstop.",
    icon: Code2,
    certificateFile: "/certificates/cosmohack1.webp",
  },
  {
    id: "samsung-ai-treasure-hunt",
    badge: "AI Challenge",
    metric: "Participant",
    title: "Samsung Galaxy AI Treasure Hunt 2026",
    organization: "Unstop",
    period: "Jun 25, 2026",
    outcome: "Certificate of Participation",
    description:
      "Participated in the Samsung Galaxy AI Treasure Hunt 2026 organized on June 25, 2026.",
    icon: Sparkles,
    certificateFile: "/certificates/samsung-galaxy-ai-treasure-hunt.webp",
  },
  {
    id: "tata-crucible-2025",
    badge: "Campus Quiz",
    metric: "2025",
    title: "TATA Crucible Campus Quiz 2025",
    organization: "Tata Group (via Unstop)",
    period: "2025",
    outcome: "Certificate of Participation",
    description:
      "Represented Brainware University in the TATA Crucible Campus Quiz 2025 organized by the Tata Group.",
    icon: Award,
    certificateFile: "/certificates/tata-crucible-2025.webp",
  },
  {
    id: "gfg-national-rank",
    badge: "Campus Leadership",
    metric: "Completed",
    title: "GeeksforGeeks Campus Mantri — 2026 Batch",
    organization: "GeeksforGeeks India",
    period: "6 months tenure • Completed",
    outcome: "Completion Certificate (6 months tenure)",
    description:
      "Completed the six-month GeeksforGeeks Campus Mantri tenure representing Brainware University.",
    icon: Trophy,
    evidence: "https://www.linkedin.com/feed/update/urn:li:activity:7535223884510498817/",
  },
  {
    id: "gsa-semester-1",
    badge: "Ambassador Program",
    metric: "Semester 1",
    title: "Google Student Ambassador Program 2026",
    organization: "Google Student Ambassador Program 2026 • Ping Network",
    period: "Nov 4, 2026",
    outcome: "Certificate of Participation (Semester 1)",
    description:
      "Awarded for active participation as a Google Student Ambassador in Semester 1 representing Brainware University.",
    icon: Sparkles,
    evidence: "https://www.linkedin.com/feed/update/urn:li:activity:7486335556092874752/",
    certificateFile: "/certificates/gsa-2026-semester1.webp",
  },
  {
    id: "gsa-winner",
    badge: "Competition Winner",
    metric: "1 of 10",
    title: "Google Ambassador Fun-Meet Challenge",
    organization: "Google Student Ambassador Program",
    period: "2026",
    outcome: "National challenge winner (1 of 10)",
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
    outcome: "Confirmed 2027 connector role",
    description:
      "Designated as Google Student Ambassador West Bengal Connector 2027 alongside prior 2026 Google Student Ambassador participation.",
    icon: Sparkles,
    evidence: "https://in.linkedin.com/in/souptik-chatterjee",
  },
];

export default function Achievements({ existingCertificates = {} }: AchievementsProps) {
  return (
    <section id="achievements" className="achievements-section">
      <div className="wrap section-pad">
        {/* Section Header */}
        <div className="section-head">
          <div>
            <span className="section-eyebrow">HONORS &amp; RECOGNITION // 04</span>
            <h2 className="section-heading">
              Technical &amp; Campus <br />
              <span className="heading-italic">Milestones.</span>
            </h2>
          </div>
          <p className="section-head-desc">
            Hackathons, coding challenges, and campus milestones.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="achievements-grid">
          {ACHIEVEMENTS.map((ach) => {
            const Icon = ach.icon;
            const certificate = ach.certificateFile && existingCertificates[ach.certificateFile]
              ? ach.certificateFile
              : undefined;
            const evidence = certificate ?? ach.evidence;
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
                    {evidence && <CheckCircle size={13} aria-hidden="true" />}
                    <span>{evidence ? ach.outcome : "Evidence pending"}</span>
                  </span>

                  {evidence && (
                    <a
                      href={evidence}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-repo-link"
                      aria-label={`${certificate ? "View certificate" : "View supporting activity"} for ${ach.title}`}
                    >
                      <span>{certificate ? "View certificate" : "View supporting activity"}</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
