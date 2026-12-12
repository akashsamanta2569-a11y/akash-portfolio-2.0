export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  credentialImage?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "skillup-generative-ai",
    title: "Introduction to Generative AI — Course Completion",
    issuer: "Simplilearn SkillUp",
    issueDate: "October 2025",
    credentialImage: "/credentials/genai.webp",
    credentialUrl: "/credentials/genai.webp",
  },
  {
    id: "google-student-ambassador",
    title: "Google Student Ambassador — Semester 1 Participation",
    issuer: "Google Student Ambassador Program",
    issueDate: "November 2026",
    credentialUrl: "https://www.linkedin.com/posts/akash-samanta-a3331b371_googlestudentambassador-gsa2026-teamgemini-activity-7495863246906736641-z2Nj",
  },
  {
    id: "texibition-xibit",
    title: "The XiBit at TEXIBITION 2K26 — Participation",
    issuer: "Brainware University",
    issueDate: "March 2026",
    credentialImage: "/credentials/texibition.webp",
    credentialUrl: "/credentials/texibition.webp",
  },
];
