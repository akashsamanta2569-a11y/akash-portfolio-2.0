import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PROFILE } from "../data/profile";

export const viewport: Viewport = {
  themeColor: "#FAFAF8",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.portfolioUrl),
  alternates: { canonical: "/" },
  title: `${PROFILE.name} — ${PROFILE.roleTitle}`,
  description:
    "Personal portfolio of Akash Samanta — B.Tech CSE (AI & ML) student at Brainware University (2025–2029). Applied ML, FastAPI backend systems, and full-stack software engineering.",
  keywords: [
    "Akash Samanta",
    "Backend Developer",
    "AI ML Engineer",
    "Python",
    "FastAPI",
    "Next.js",
    "Kolkata Real Estate AI",
    "MemoryVault AI",
    "LandGuard AI",
    "AadhaarGati",
    "Brainware University",
    "Google Student Ambassador",
  ],
  authors: [{ name: PROFILE.name, url: "https://github.com/akashsamanta2569-a11y" }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PROFILE.portfolioUrl,
    title: `${PROFILE.name} — ${PROFILE.roleTitle}`,
    description:
      "B.Tech CSE (AI & ML) student at Brainware University building backend systems, applied ML applications, and full-stack software.",
    siteName: `${PROFILE.name} Portfolio`,
  },
  twitter: {
    card: "summary",
    title: `${PROFILE.name} — ${PROFILE.roleTitle}`,
    description:
      "B.Tech CSE (AI & ML) at Brainware University (2025–2029). Applied AI, FastAPI backends, and full-stack engineering.",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* App Router root layout loads Google Fonts here because next/font/google fails in offline builds */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=JetBrains+Mono:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;1,500;1,600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
