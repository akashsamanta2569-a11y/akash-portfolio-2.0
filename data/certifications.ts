export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  outcome: string;
  thumbnail: string;
  credentialUrl?: string;
  certificateFile?: string;
}

/**
 * Verified certifications and technical workshop credentials.
 * Uses only titles, issuers, dates, outcomes, and verification links directly observed on source documents.
 */
export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "mongodb-vector-search",
    title: "Building AI-Powered Search with MongoDB Vector Search",
    issuer: "MongoDB, Inc",
    issueDate: "Jun 26, 2026",
    outcome: "Proof of Completion",
    thumbnail: "/certificates/thumbs/mongodb-vector-search.webp",
    credentialUrl:
      "https://www.credly.com/badges/de3fee77-2a53-43b7-abc7-25956133a0c4",
  },
  {
    id: "mongodb-rag-apps",
    title: "Building RAG Apps Using MongoDB",
    issuer: "MongoDB, Inc",
    issueDate: "Jun 26, 2026",
    outcome: "Proof of Completion",
    thumbnail: "/certificates/thumbs/mongodb-rag-apps.webp",
    credentialUrl:
      "https://www.credly.com/badges/f59ff8bb-eb31-4ffb-93aa-40a844c61b6f",
  },
  {
    id: "mongodb-indexing-fundamentals",
    title: "MongoDB Indexing Design Fundamentals",
    issuer: "MongoDB, Inc",
    issueDate: "Jun 26, 2026",
    outcome: "Proof of Completion",
    thumbnail: "/certificates/thumbs/mongodb-indexing-fundamentals.webp",
    credentialUrl:
      "https://www.credly.com/badges/daf367d8-9410-48df-b6e6-e4196086bfc7",
  },
  {
    id: "mongodb-crud-operations",
    title: "CRUD Operations in MongoDB",
    issuer: "MongoDB, Inc",
    issueDate: "Jun 26, 2026",
    outcome: "Proof of Completion",
    thumbnail: "/certificates/thumbs/mongodb-crud-operations.webp",
    credentialUrl:
      "https://www.credly.com/badges/8b7750e2-29b1-417d-8e90-2e1407e1dd50",
  },
  {
    id: "mongodb-schema-patterns",
    title: "MongoDB Schema Design Patterns and Anti-patterns Skill Badge",
    issuer: "MongoDB, Inc",
    issueDate: "Jun 25, 2026",
    outcome: "Proof of Completion",
    thumbnail: "/certificates/thumbs/mongodb-schema-patterns.webp",
    credentialUrl:
      "https://www.credly.com/badges/b8958aae-e578-4f38-a049-db9bc3f66ca5",
  },
  {
    id: "mongodb-overview-architecture",
    title: "MongoDB Overview: Core Concepts and Architecture",
    issuer: "MongoDB, Inc",
    issueDate: "Jun 25, 2026",
    outcome: "Proof of Completion",
    thumbnail: "/certificates/thumbs/mongodb-overview-architecture.webp",
    credentialUrl:
      "https://www.credly.com/badges/05732a7f-50b5-4129-be5e-23613f415b68",
  },
  {
    id: "mongodb-relational-to-document",
    title: "From Relational Model (SQL) to MongoDBs Document Model",
    issuer: "MongoDB, Inc",
    issueDate: "Jun 25, 2026",
    outcome: "Proof of Completion",
    thumbnail: "/certificates/thumbs/mongodb-relational-to-document.webp",
    credentialUrl:
      "https://www.credly.com/badges/22e7905f-d547-45ff-aa03-8d0ce44a7972",
  },
  {
    id: "gdg-kochi-gemini-alloydb",
    title: "Building Real-Time Surplus Engine with Gemini & AlloyDB",
    issuer: "Google Developer Groups Cloud • Kochi",
    issueDate: "Date not listed",
    outcome: "Specialized Workshop Completion",
    thumbnail: "/certificates/thumbs/gdg-kochi-gemini-alloydb.webp",
    certificateFile: "/certificates/gdg-kochi-gemini-alloydb.webp",
  },
  {
    id: "kshitij-kolkata-tech-workshop",
    title: "Kolkata Tech Workshop (Kshitij 2027)",
    issuer: "Kshitij, IIT Kharagpur",
    issueDate: "Nov 1, 2026",
    outcome: "Certificate of Participation",
    thumbnail: "/certificates/thumbs/kshitij-kolkata-tech-workshop.webp",
    certificateFile: "/certificates/kshitij-kolkata-tech-workshop.webp",
  },
  {
    id: "skillup-generative-ai",
    title: "Introduction to Generative AI",
    issuer: "Simplilearn SkillUp",
    issueDate: "October 2025",
    outcome: "Course Completion",
    thumbnail: "/credentials/genai.webp",
    certificateFile: "/credentials/genai.webp",
  },
  {
    id: "texibition-xibit",
    title: "The XiBit at TEXIBITION 2K26",
    issuer: "Brainware University",
    issueDate: "March 2026",
    outcome: "Certificate of Participation",
    thumbnail: "/credentials/texibition.webp",
    certificateFile: "/credentials/texibition.webp",
  },
];
