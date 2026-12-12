"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { PROFILE } from "../data/profile";

export default function Footer() {
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setCurrentTime(timeStr);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-top-row">
          <div className="footer-brand">
            <a href="#top" className="footer-logo">
              {PROFILE.shortBrand}
              <span className="logo-dot">.</span>
            </a>
            <p className="footer-bio">
              {PROFILE.education.degree} at {PROFILE.education.institution} ({PROFILE.education.period}).
              Backend systems, applied AI, and full-stack software engineering.
            </p>
          </div>

          <div className="footer-time-box">
            <span className="time-label">LOCAL TIME (IST / WB, INDIA):</span>
            <div className="time-value">
              <span className="time-dot" aria-hidden="true" />
              <span>{currentTime ? `${currentTime} IST` : "IST (UTC+5:30)"}</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom-row">
          <div className="footer-copy">
            © {new Date().getFullYear()} {PROFILE.name.toUpperCase()}. ALL RIGHTS RESERVED.
          </div>

          <div className="footer-tech-stack">
            <span>BUILT WITH NEXT.JS 15 • THREE.JS • TYPESCRIPT</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="footer-back-to-top"
            aria-label="Back to top"
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
