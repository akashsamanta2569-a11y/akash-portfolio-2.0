import Image from "next/image";
import { Award, Calendar, ExternalLink } from "lucide-react";
import { CERTIFICATIONS, type CertificationItem } from "../data/certifications";

interface CertificationsProps {
  items?: CertificationItem[];
  existingImages?: Record<string, boolean>;
}

export default function Certifications({
  items = CERTIFICATIONS,
  existingImages = {},
}: CertificationsProps) {
  if (items.length === 0) {
    return null;
  }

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
            Completed technical credentials and verified training records.
          </p>
        </div>

        <div className="certifications-grid">
          {items.map((cert) => {
            const hasImage = Boolean(
              cert.credentialImage && existingImages[cert.credentialImage]
            );
            return (
              <article key={cert.id} className="certification-card">
                {hasImage && cert.credentialImage && (
                  <div className="certification-image-wrap">
                    <Image
                      src={cert.credentialImage}
                      alt={`${cert.title} certificate`}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="certification-image"
                    />
                  </div>
                )}

                <div className="certification-body">
                  <div className="certification-meta">
                    <span className="certification-issuer">
                      <Award size={14} />
                      <span>{cert.issuer}</span>
                    </span>
                    <span className="certification-date">
                      <Calendar size={13} />
                      <span>{cert.issueDate}</span>
                    </span>
                  </div>

                  <h3 className="certification-title">{cert.title}</h3>

                  {cert.credentialUrl && (
                    <div className="certification-footer">
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-repo-link"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
