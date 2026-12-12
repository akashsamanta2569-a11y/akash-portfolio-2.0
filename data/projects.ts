export interface ProjectData {
  id: string;
  number: string;
  name: string;
  tagline: string;
  featured?: boolean;
  category: "ai" | "backend" | "hackathon";
  categoryLabel: string;
  status: string;
  problemStatement: string;
  contribution: string;
  description: string;
  extendedOverview: string;
  keyFeatures: string[];
  techStack: string[];
  screenshotPath: string;
  screenshotAlt: string;
  repoUrl?: string;
  liveUrl?: string;
  apiUrl?: string;
  apiLabel?: string;
  badge?: string;
  accentColor: string;
  accentTint: string;
  monogram: string;
}

export const PROJECTS: ProjectData[] = [
  {
    id: "kolkata-real-estate-ai",
    number: "01",
    name: "Kolkata Real Estate AI",
    tagline: "Residential Property Price Prediction Using Linear Regression",
    featured: true,
    category: "ai",
    categoryLabel: "Flagship • Full-Stack ML",
    status: "Backend Deployed",
    badge: "Flagship Project",
    problemStatement:
      "Homebuyers and analysts navigating Kolkata's residential market lack transparent, feature-driven baseline valuation tools beyond manual broker estimates.",
    contribution:
      "Built the data preprocessing and Linear Regression pipeline in Python/Scikit-learn, exposed prediction endpoints with FastAPI, and integrated the Next.js frontend workflow.",
    description:
      "Residential property price prediction platform powered by Linear Regression, pairing a Python, Pandas, and Scikit-learn modeling pipeline with a FastAPI inference service and Next.js interface.",
    extendedOverview:
      "Kolkata Real Estate AI applies supervised Linear Regression to estimate residential property valuations across structured housing attributes. Data cleaning and feature preparation are handled in Python with Pandas and Scikit-learn, served via a FastAPI backend endpoint previously deployed on Render and consumed by a Next.js web interface.",
    keyFeatures: [
      "Linear Regression price estimation trained with Scikit-learn",
      "Structured dataset cleaning and feature preparation using Pandas",
      "FastAPI inference endpoint previously deployed on Render",
      "Next.js client interface for structured property inputs and predictions",
    ],
    techStack: ["Python", "Pandas", "Scikit-learn", "FastAPI", "Next.js"],
    screenshotPath: "/projects/real-estate.webp",
    screenshotAlt: "Kolkata Real Estate AI application interface screenshot",
    apiUrl: "https://kolkata-real-estate-ai.onrender.com",
    apiLabel: "Backend API",
    accentColor: "#6C5CE7",
    accentTint: "linear-gradient(135deg, #F0EEFC 0%, #E5E0FA 100%)",
    monogram: "KR",
  },
  {
    id: "memoryvault-ai",
    number: "02",
    name: "MemoryVault AI",
    tagline: "AI-Powered Memory Support & Family Caregiver Platform",
    category: "ai",
    categoryLabel: "Full-Stack • Applied AI",
    status: "Active Development",
    badge: "Applied AI Platform",
    problemStatement:
      "Individuals navigating memory gaps and their family caregivers lack a unified, secure workspace for conversational recall, shared family archives, and care routines.",
    contribution:
      "Architected the FastAPI service layer, MongoDB persistence model, JWT authentication, and episodic-to-semantic memory support workflows.",
    description:
      "AI-powered memory support and family caregiver platform featuring conversational memory recall, a shared family vault, medicine and appointment scheduling, and caregiver oversight.",
    extendedOverview:
      "MemoryVault AI organizes daily personal context into structured memory records backed by MongoDB and JWT-protected FastAPI endpoints, helping bridge episodic recall with family caregiver support.",
    keyFeatures: [
      "AI memory chat with structured context retrieval",
      "Secure family vault for shared archives and stories",
      "Medicine and appointment scheduling reminders",
      "Episodic-to-semantic memory consolidation workflow",
      "Dedicated caregiver dashboard for routine tracking",
    ],
    techStack: ["FastAPI", "MongoDB", "JWT", "Python"],
    screenshotPath: "/projects/memoryvault.webp",
    screenshotAlt: "MemoryVault AI caregiver and memory companion screenshot",
    repoUrl: "https://github.com/akashsamanta2569-a11y/memoryvault-ai",
    accentColor: "#7C6EE6",
    accentTint: "linear-gradient(135deg, #F2F0FC 0%, #E8E3FA 100%)",
    monogram: "MV",
  },
  {
    id: "landguard-ai",
    number: "03",
    name: "LandGuard AI",
    tagline: "Predictive Land Encroachment Detection & Geospatial Monitoring",
    category: "hackathon",
    categoryLabel: "Geospatial • Machine Learning",
    status: "SIH 2026 Internal Top Scorer",
    badge: "Smart India Hackathon 2026",
    problemStatement:
      "Manual periodic land surveys fail to catch unauthorized boundary encroachments early across large geospatial parcels.",
    contribution:
      "Implemented satellite tile difference segmentation, polygon boundary alert logic, and Flask API endpoints for the SIH 2026 internal evaluation.",
    description:
      "Smart India Hackathon 2026 project focused on land encroachment detection using computer vision, geospatial tile comparison, and automated boundary transgression alerts.",
    extendedOverview:
      "Developed for Smart India Hackathon 2026, LandGuard AI compares historical satellite tiles against parcel boundary shapefiles to flag potential encroachments. The project earned top-scoring recognition in Brainware University's internal SIH 2026 selection.",
    keyFeatures: [
      "Satellite tile comparison and difference segmentation",
      "Automated boundary transgression alerts and polygon overlays",
      "Encroachment risk scoring and historical comparison view",
      "Top scorer in internal university SIH 2026 evaluation",
    ],
    techStack: ["Python", "OpenCV", "Geospatial ML", "Flask", "NumPy", "Pandas"],
    screenshotPath: "/projects/landguard.webp",
    screenshotAlt: "LandGuard AI geospatial encroachment monitoring screenshot",
    repoUrl: "https://github.com/akashsamanta2569-a11y/SIH26017-LandGuard-AI",
    accentColor: "#2E7D5A",
    accentTint: "linear-gradient(135deg, #EEF7F2 0%, #DFEFE6 100%)",
    monogram: "LG",
  },
  {
    id: "aadhaargati",
    number: "04",
    name: "AadhaarGati",
    tagline: "UIDAI Data Hackathon 2026 Analytics & Enrolment Dashboard",
    category: "hackathon",
    categoryLabel: "Data Engineering • Analytics",
    status: "Hackathon Project",
    badge: "UIDAI Data Hackathon 2026",
    problemStatement:
      "Administrative teams need clear visibility into regional enrolment surges and red-zone bottlenecks hidden inside large demographic datasets.",
    contribution:
      "Built the Pandas analytics pipeline, SQLAlchemy/SQLite query layer, and interactive Chart.js visualizations served through Flask.",
    description:
      "UIDAI Data Hackathon 2026 analytics platform for Aadhaar enrolment trend analysis, surge forecasting, red-zone bottleneck identification, and regional visualization.",
    extendedOverview:
      "Built for UIDAI Data Hackathon 2026, AadhaarGati processes large demographic and enrolment datasets to surface regional operational backlogs, forecast demand surges, and visualize state-level patterns via Chart.js and Flask.",
    keyFeatures: [
      "Time-series forecasting for enrolment demand surges",
      "Red-zone bottleneck identification via regional clustering",
      "Interactive multi-filter dashboard built with Chart.js and Flask",
      "Structured SQLite and SQLAlchemy query layer",
    ],
    techStack: ["Python", "Flask", "Pandas", "Chart.js", "SQLAlchemy", "SQLite"],
    screenshotPath: "/projects/aadhaargati.webp",
    screenshotAlt: "AadhaarGati analytics dashboard screenshot",
    repoUrl: "https://github.com/akashsamanta2569-a11y/uidai-aadhaar-enrolment-dashboard",
    accentColor: "#D97706",
    accentTint: "linear-gradient(135deg, #FEF7EE 0%, #FCEBDB 100%)",
    monogram: "AG",
  },
  {
    id: "trustchain",
    number: "05",
    name: "TrustChain",
    tagline: "QR-Based Skill Badge Verification & Credential Prototype",
    category: "backend",
    categoryLabel: "Backend Security • Cryptography",
    status: "Prototype",
    badge: "Verification Prototype",
    problemStatement:
      "Student and hackathon skill credentials are easily altered without a lightweight, tamper-evident verification check.",
    contribution:
      "Designed cryptographic hash payload signing, QR validation flows, and lightweight Flask/SQLite verification routes.",
    description:
      "Skill badge verification prototype featuring QR-based credential validation, cryptographic integrity checks, and tamper-resistant audit records.",
    extendedOverview:
      "TrustChain explores lightweight credential integrity for hackathons and academic badges by signing QR payloads with cryptographic hashes verified against a Flask and SQLite backend.",
    keyFeatures: [
      "Cryptographic signature creation and QR badge generation",
      "Verification endpoint for validating credential payloads",
      "Lightweight audit trails backed by SQLite and Flask",
      "Tamper detection for modified recipient or issue metadata",
    ],
    techStack: ["Flask", "SQLite", "Python", "QR Validation", "REST APIs"],
    screenshotPath: "/projects/trustchain.webp",
    screenshotAlt: "TrustChain QR credential verification prototype screenshot",
    accentColor: "#3B82F6",
    accentTint: "linear-gradient(135deg, #EEF4FD 0%, #DCE8FA 100%)",
    monogram: "TC",
  },
];
