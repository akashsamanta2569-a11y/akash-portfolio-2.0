export interface SocialProfileLink {
  id:
    | "github"
    | "linkedin"
    | "linktree"
    | "aws"
    | "medium"
    | "substack"
    | "x"
    | "stackoverflow";
  label: string;
  url: string;
  confirmed: boolean;
  description?: string;
}

export const PROFILE = {
  name: "Akash Samanta",
  shortBrand: "akash",
  roleTitle: "Backend Developer & AI/ML Engineer",
  availabilityBadge: "Available 2027",
  heroAvailability: "OPEN TO 2027 ROLES & INTERNSHIPS",
  contactAvailability: "Available for 2027 Roles",
  education: {
    degree: "B.Tech CSE (Artificial Intelligence & Machine Learning)",
    shortDegree: "B.Tech CSE (AI & ML)",
    institution: "Brainware University",
    period: "2025–2029 (Expected)",
  },
  location: "West Bengal, India",
  email: "akashsamanta2569@gmail.com",
  portfolioUrl: "https://akash-portfolio-2-0.vercel.app",
  communityName: "CampusX",
  communityUrl: "https://chat.whatsapp.com/G59DtrCUDglIoB9hxgTAxx",
} as const;

/**
 * Structured social and developer profile registry.
 * Only entries with `confirmed: true` and a valid `url` are rendered publicly.
 */
export const SOCIAL_LINKS: SocialProfileLink[] = [
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/akashsamanta2569-a11y",
    confirmed: true,
    description: "Source repositories and open-source work",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/akash-samanta-a3331b371/",
    confirmed: true,
    description: "Professional profile and academic updates",
  },
  {
    id: "linktree",
    label: "Linktree",
    url: "",
    confirmed: false,
  },
  {
    id: "aws",
    label: "AWS Builder Center",
    url: "",
    confirmed: false,
  },
  {
    id: "medium",
    label: "Medium",
    url: "",
    confirmed: false,
  },
  {
    id: "substack",
    label: "Substack",
    url: "",
    confirmed: false,
  },
  {
    id: "x",
    label: "X",
    url: "",
    confirmed: false,
  },
  {
    id: "stackoverflow",
    label: "Stack Overflow",
    url: "",
    confirmed: false,
  },
];

export const CONFIRMED_SOCIAL_LINKS = SOCIAL_LINKS.filter(
  (item) => item.confirmed && Boolean(item.url)
);
