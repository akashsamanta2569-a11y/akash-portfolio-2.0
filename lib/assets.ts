import fs from "node:fs";
import path from "node:path";

const PUBLIC_DIR = path.join(process.cwd(), "public");

const RESUME_CANDIDATES = [
  "Akash-Samanta-Resume.pdf",
  "akash-samanta-resume.pdf",
  "resume.pdf",
  "Resume.pdf",
];

/**
 * Checks whether a résumé PDF exists in `public/` and returns its public URL path.
 */
export function getAvailableResumePath(): string | null {
  for (const filename of RESUME_CANDIDATES) {
    const filePath = path.join(PUBLIC_DIR, filename);
    if (fs.existsSync(filePath)) {
      return `/${filename}`;
    }
  }
  return null;
}

/**
 * Checks which public asset paths (e.g., `/projects/real-estate.webp`) exist on disk.
 * Prevents broken image requests and console 404 errors when screenshots are pending.
 */
export function getExistingPublicAssets(assetPaths: string[]): Record<string, boolean> {
  const result: Record<string, boolean> = {};
  for (const assetPath of assetPaths) {
    if (!assetPath) continue;
    const normalized = assetPath.replace(/^\/+/, "");
    const fullPath = path.join(PUBLIC_DIR, normalized);
    result[assetPath] = fs.existsSync(fullPath);
  }
  return result;
}
