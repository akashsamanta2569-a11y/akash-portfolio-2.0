"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  RotateCcw,
  Send,
} from "lucide-react";
import { CONFIRMED_SOCIAL_LINKS, PROFILE, type SocialProfileLink } from "../data/profile";
import { CONTACT_LIMITS, isValidEmail } from "../lib/contact";

function getSocialIcon(id: SocialProfileLink["id"]) {
  switch (id) {
    case "github":
      return Github;
    case "linkedin":
      return Linkedin;
    default:
      return ExternalLink;
  }
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [formError, setFormError] = useState<string>("");
  const [canRetry, setCanRetry] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // Honeypot field
  });

  const contactEmail = PROFILE.email;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const submitMessage = async () => {
    if (isSubmitting) return;

    setFormError("");
    setCanRetry(false);

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName.length < CONTACT_LIMITS.nameMin) {
      setFormError(`Please enter your name (at least ${CONTACT_LIMITS.nameMin} characters).`);
      return;
    }

    if (trimmedName.length > CONTACT_LIMITS.nameMax) {
      setFormError(`Name must be ${CONTACT_LIMITS.nameMax} characters or fewer.`);
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    if (trimmedSubject.length > CONTACT_LIMITS.subjectMax) {
      setFormError(`Subject must be ${CONTACT_LIMITS.subjectMax} characters or fewer.`);
      return;
    }

    if (trimmedMessage.length < CONTACT_LIMITS.messageMin) {
      setFormError(
        `Please include a brief message (at least ${CONTACT_LIMITS.messageMin} characters).`
      );
      return;
    }

    if (trimmedMessage.length > CONTACT_LIMITS.messageMax) {
      setFormError(`Message must be ${CONTACT_LIMITS.messageMax} characters or fewer.`);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          website: formData.website,
        }),
      });

      const result: { ok?: boolean; error?: string } = await response
        .json()
        .catch(() => ({}));

      if (!response.ok || !result.ok) {
        setFormError(
          result.error || "Unable to send your message right now. Please try again."
        );
        setCanRetry(response.status >= 500 || response.status === 429);
        return;
      }

      setSubmittedName(trimmedName);
      setFormSubmitted(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      });
    } catch {
      setFormError("Network error while sending your message. Please try again.");
      setCanRetry(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitMessage();
  };

  return (
    <section id="contact" className="contact-section">
      <div className="wrap section-pad">
        <div className="contact-card-wrapper">
          <div className="contact-grid">
            {/* Left Column: Direct Info & Verified Profiles */}
            <div className="contact-editorial">
              <div className="contact-meta-eyebrow">
                <span className="section-eyebrow">GET IN TOUCH // 06</span>
                <span className="availability-tag">
                  <span className="live-dot" />
                  <span>{PROFILE.contactAvailability}</span>
                </span>
              </div>

              <h2 className="contact-heading">
                Let&apos;s build <br />
                <span className="heading-italic">something good.</span>
                <span className="contact-sparkle" aria-hidden="true">✳</span>
              </h2>

              <p className="contact-description">
                Whether you have a 2027 internship or engineering role, or an applied AI and
                backend collaboration in mind, feel free to reach out directly.
              </p>

              {/* Copyable Email Box */}
              <div className="email-copy-box">
                <div className="email-info">
                  <span className="email-label">DIRECT EMAIL INQUIRIES</span>
                  <div className="email-address">{contactEmail}</div>
                </div>

                <div className="email-actions">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-copy-email"
                    title="Copy email to clipboard"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check size={15} className="copied-check" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={15} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${contactEmail}`}
                    className="btn-mailto"
                    title="Open email application"
                    aria-label={`Send email to ${contactEmail}`}
                  >
                    <Mail size={16} />
                  </a>
                </div>
              </div>

              {/* Verified Profiles Row */}
              <div className="contact-profiles-strip">
                <span className="profiles-label">VERIFIED PROFILES:</span>
                <div className="profile-links-list">
                  {CONFIRMED_SOCIAL_LINKS.map((profile) => {
                    const Icon = getSocialIcon(profile.id);
                    return (
                      <a
                        key={profile.id}
                        href={profile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="profile-link-btn"
                        title={profile.description || profile.label}
                      >
                        <Icon size={16} />
                        <span>{profile.label}</span>
                        <ArrowUpRight size={13} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Quick Message Dispatch */}
            <div className="contact-form-column">
              <div className="contact-form-container">
                <div className="form-top-bar">
                  <MessageSquare size={16} className="form-top-icon" />
                  <span className="form-top-title">Quick Message Dispatch</span>
                </div>

                {formSubmitted ? (
                  <div className="form-success-state" role="status" aria-live="polite">
                    <div className="success-icon-wrap" aria-hidden="true">
                      <Check size={28} />
                    </div>
                    <h3>Your message has been sent successfully!</h3>
                    <p>
                      Thank you{submittedName ? `, ${submittedName}` : ""}. Your message has been
                      saved and I will get back to you soon. You can also reach out directly at{" "}
                      <a href={`mailto:${contactEmail}`} className="inline-email-link">
                        {contactEmail}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      className="btn btn-secondary form-another-btn"
                      onClick={() => {
                        setFormSubmitted(false);
                        setSubmittedName("");
                        setFormError("");
                      }}
                    >
                      Send Another Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="quick-contact-form" noValidate>
                    {/* Honeypot input hidden from real users */}
                    <div className="sr-only-honeypot" aria-hidden="true">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.website}
                        onChange={(e) =>
                          setFormData({ ...formData, website: e.target.value })
                        }
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-name" className="form-label">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        maxLength={CONTACT_LIMITS.nameMax}
                        autoComplete="name"
                        placeholder="Your full name"
                        value={formData.name}
                        disabled={isSubmitting}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="form-input"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-email" className="form-label">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        maxLength={CONTACT_LIMITS.emailMax}
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        disabled={isSubmitting}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="form-input"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-subject" className="form-label">
                        Subject / Topic
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        maxLength={CONTACT_LIMITS.subjectMax}
                        placeholder="Internship / Backend Role / AI Collaboration"
                        value={formData.subject}
                        disabled={isSubmitting}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        className="form-input"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-message" className="form-label">
                        Your Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={4}
                        maxLength={CONTACT_LIMITS.messageMax}
                        placeholder="Tell me a bit about what you're working on or how we can collaborate..."
                        value={formData.message}
                        disabled={isSubmitting}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="form-textarea"
                      />
                    </div>

                    {formError && (
                      <div className="form-error-banner" role="alert" aria-live="assertive">
                        <span>{formError}</span>
                        {canRetry && (
                          <button
                            type="button"
                            className="btn-retry-error"
                            onClick={submitMessage}
                            disabled={isSubmitting}
                          >
                            <RotateCcw size={13} />
                            <span>Retry</span>
                          </button>
                        )}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="btn btn-primary form-submit-btn"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                    >
                      <span>{isSubmitting ? "Sending message..." : "Send Direct Message"}</span>
                      <Send size={15} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
