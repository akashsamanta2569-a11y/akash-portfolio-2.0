"use client";

import Image from "next/image";
import { useState } from "react";
import { Award, Calendar, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { CERTIFICATIONS, type CertificationItem } from "../data/certifications";

interface CertificationsProps {
  items?: CertificationItem[];
  existingImages?: Record<string, boolean>;
}

export default function Certifications({
  items = CERTIFICATIONS,
  existingImages = {},
}: CertificationsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [turnDirection, setTurnDirection] = useState<"next" | "prev" | null>(null);

  if (items.length === 0) {
    return null;
  }

  const total = items.length;
  const currentCert = items[activeIndex] ?? items[0];

  const goPrevious = () => {
    if (activeIndex <= 0) return;
    setTurnDirection("prev");
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const goNext = () => {
    if (activeIndex >= total - 1) return;
    setTurnDirection("next");
    setActiveIndex((prev) => Math.min(total - 1, prev + 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrevious();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const hasThumb = Boolean(
    currentCert.thumbnail && existingImages[currentCert.thumbnail]
  );

  const fullCertificateHref =
    currentCert.credentialUrl ||
    (currentCert.certificateFile && existingImages[currentCert.certificateFile]
      ? currentCert.certificateFile
      : undefined);

  const turnClass =
    turnDirection === "next"
      ? "is-turning-next"
      : turnDirection === "prev"
      ? "is-turning-prev"
      : "";

  return (
    <section id="certifications" className="certifications-section">
      <div className="wrap section-pad">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">CREDENTIALS // CERTIFICATIONS</span>
            <h2 className="section-heading">
              Verified <br />
              <span className="heading-italic">Certifications.</span>
            </h2>
          </div>
          <p className="section-head-desc">
            Browse verified skill badges and workshop certificates one page at a time.
          </p>
        </div>

        <div
          className="cert-flipbook"
          role="region"
          aria-roledescription="flipbook"
          aria-label="Certificates flipbook"
          tabIndex={0}
          onKeyDown={handleKeyDown}
        >
          {/* Flipbook Controls & Page Indicator */}
          <div className="cert-flipbook-controls">
            <button
              type="button"
              className="cert-flipbook-nav-btn"
              onClick={goPrevious}
              disabled={activeIndex === 0}
              aria-label="Previous certificate"
            >
              <ChevronLeft size={16} />
              <span>Previous</span>
            </button>

            <span className="cert-flipbook-indicator" aria-live="polite">
              {activeIndex + 1} of {total}
            </span>

            <button
              type="button"
              className="cert-flipbook-nav-btn"
              onClick={goNext}
              disabled={activeIndex === total - 1}
              aria-label="Next certificate"
            >
              <span>Next</span>
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Single-Page Stage */}
          <div className="cert-flipbook-stage">
            <article
              key={currentCert.id}
              className={`cert-flipbook-page ${turnClass}`}
              aria-label={`Certificate ${activeIndex + 1} of ${total}: ${currentCert.title}`}
            >
              <div className="cert-flipbook-thumb-wrap">
                {hasThumb ? (
                  <Image
                    src={currentCert.thumbnail}
                    alt={`${currentCert.title} thumbnail`}
                    width={720}
                    height={540}
                    priority={activeIndex === 0}
                    loading={activeIndex === 0 ? "eager" : "lazy"}
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="cert-flipbook-thumb"
                  />
                ) : (
                  <div className="cert-flipbook-thumb-fallback" aria-hidden="true">
                    <Award size={28} />
                  </div>
                )}
              </div>

              <div className="cert-flipbook-details">
                <div className="cert-flipbook-meta">
                  <span className="certification-issuer">
                    <Award size={14} aria-hidden="true" />
                    <span>{currentCert.issuer}</span>
                  </span>
                  <span className="certification-date">
                    <Calendar size={13} aria-hidden="true" />
                    <span>{currentCert.issueDate}</span>
                  </span>
                </div>

                <h3 className="cert-flipbook-title">{currentCert.title}</h3>
                <p className="certification-date">{currentCert.outcome}</p>

                {fullCertificateHref && (
                  <div className="cert-flipbook-actions">
                    <a
                      href={fullCertificateHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-repo-link"
                      aria-label={`${currentCert.credentialUrl ? "Verify with issuer" : "View full certificate"} for ${currentCert.title}`}
                    >
                      <span>{currentCert.credentialUrl ? "Verify with issuer" : "View full certificate"}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
