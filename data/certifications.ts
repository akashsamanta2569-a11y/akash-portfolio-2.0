export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  credentialImage?: string;
}

/**
 * Verified certifications registry.
 * Keep empty until real, verifiable certification records are added.
 * When empty, the Certifications section and its navigation link are automatically hidden.
 */
export const CERTIFICATIONS: CertificationItem[] = [];
