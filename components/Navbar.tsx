"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { PROFILE } from "../data/profile";

interface NavbarProps {
  hasCertifications?: boolean;
  hasArticles?: boolean;
  resumePath?: string | null;
}

export default function Navbar({
  hasCertifications = false,
  hasArticles = false,
  resumePath = null,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("top");

  const navItems = useMemo(() => {
    const items = [
      { label: "Home", href: "#top" },
      { label: "About", href: "#about" },
      { label: "Projects", href: "#projects" },
      { label: "Skills", href: "#skills" },
      { label: "Achievements", href: "#achievements" },
      { label: "Experience", href: "#experience" },
    ];

    if (hasCertifications) {
      items.push({ label: "Certifications", href: "#certifications" });
    }
    if (hasArticles) {
      items.push({ label: "Articles", href: "#articles" });
    }

    items.push({ label: "Contact", href: "#contact" });

    return items;
  }, [hasCertifications, hasArticles]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems.map((item) => item.href.substring(1));
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

      if (nearBottom && sections.length > 0) {
        setActiveSection(sections[sections.length - 1]);
        return;
      }

      const scrollPos = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navItems]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className={`site-header-outer ${scrolled ? "scrolled" : ""}`}>
      <div className="site-header wrap">
        {/* Brand Logo */}
        <a href="#top" className="logo" aria-label={`${PROFILE.name} - Back to top`}>
          {PROFILE.shortBrand}
          <span className="logo-dot">.</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive ? "active" : ""}`}
                aria-current={isActive ? "location" : undefined}
              >
                {item.label}
                {isActive && <span className="nav-indicator" aria-hidden="true" />}
              </a>
            );
          })}
        </nav>

        {/* Header Right Actions */}
        <div className="header-actions">
          <div className="header-status-pill" title="Availability">
            <span className="live-dot" aria-hidden="true" />
            <span className="status-text">{PROFILE.availabilityBadge}</span>
          </div>

          {resumePath && (
            <a
              href={resumePath}
              download
              className="btn-header-resume"
              title="Download Résumé"
            >
              <Download size={13} />
              <span>Résumé</span>
            </a>
          )}

          <a href="#contact" className="btn-header-cta">
            <span>Let&apos;s talk</span>
            <ArrowUpRight size={14} />
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close menu" : "Open navigation menu"}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {menuOpen && (
        <div
          className="mobile-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        id="mobile-nav-drawer"
        className={`mobile-nav-drawer ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-nav-header">
          <span className="mobile-nav-title">Navigation</span>
          <button
            type="button"
            className="mobile-nav-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="mobile-nav-links" aria-label="Mobile Navigation">
          {navItems.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`mobile-nav-link ${
                activeSection === item.href.substring(1) ? "active" : ""
              }`}
              onClick={() => setMenuOpen(false)}
            >
              <span className="mobile-nav-num">{String(idx + 1).padStart(2, "0")}</span>
              <span className="mobile-nav-label">{item.label}</span>
              <ArrowUpRight size={16} className="mobile-nav-arrow" />
            </a>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <div className="mobile-status-row">
            <span className="live-dot" aria-hidden="true" />
            <span>Open for 2027 internships &amp; engineering roles</span>
          </div>
          {resumePath && (
            <a
              href={resumePath}
              download
              className="btn btn-secondary btn-block"
              onClick={() => setMenuOpen(false)}
            >
              <Download size={16} />
              <span>Download Résumé</span>
            </a>
          )}
          <a
            href="#contact"
            className="btn btn-primary btn-block"
            onClick={() => setMenuOpen(false)}
          >
            <span>Get In Touch</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
