"use client";

import { useState, type FormEvent } from "react";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import "./contact-page.css";

const SERVICE_TAGS = [
  "Performance Video",
  "UGC & Content",
  "Creative Testing",
  "Paid Media",
  "Full Funnel",
] as const;

export default function ContactPage() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const lines = [
      `Hi ${siteConfig.name},`,
      name.trim() ? `Name: ${name.trim()}` : null,
      contact.trim() ? `Contact: ${contact.trim()}` : null,
      selectedTags.length ? `Interested in: ${selectedTags.join(", ")}` : null,
      note.trim() ? `Brief: ${note.trim()}` : null,
    ].filter(Boolean);

    const url = getWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <main className="pm-cpage">
      <div className="pm-cpage-stage">
        <div className="pm-cpage-grid">
          {/* Left — Instant Direct Contact */}
          <div className="pm-cpage-direct">
            <p className="pm-cpage-eyebrow">
              <span className="pm-cpage-eyebrow-index">Contact</span>
              <span className="pm-cpage-eyebrow-slash" aria-hidden="true">
                /
              </span>
              <span>{siteConfig.name}</span>
            </p>

            <h1 className="pm-cpage-headline t-display">
              Let&apos;s build
              <br />
              something <span className="pm-cpage-accent">bold.</span>
            </h1>

            <p className="pm-cpage-lead">
              Skip the long questionnaires. Message us directly on WhatsApp for
              the fastest response, or drop a quick 3-line brief.
            </p>

            <div className="pm-cpage-primary-cta">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-cpage-wa-btn"
              >
                <span>Chat on WhatsApp</span>
                <span aria-hidden="true">→</span>
              </a>
              <span className="pm-cpage-wa-hint">
                Opens with a prefilled intro message
              </span>
            </div>

            <dl className="pm-cpage-details">
              <div className="pm-cpage-detail-row">
                <dt>Business WhatsApp</dt>
                <dd>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {siteConfig.whatsapp.display}
                  </a>
                </dd>
              </div>
              <div className="pm-cpage-detail-row">
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </dd>
              </div>
              <div className="pm-cpage-detail-row">
                <dt>Based in</dt>
                <dd>{siteConfig.location}</dd>
              </div>
            </dl>
          </div>

          {/* Right — Ultra-light 3-field quick brief */}
          <div className="pm-cpage-card">
            <p className="pm-cpage-card-kicker">Quick brief · 30 seconds</p>
            <h2 className="pm-cpage-card-title">Send a short note</h2>

            <form className="pm-cpage-form" onSubmit={handleSubmit}>
              <fieldset className="pm-cpage-tags">
                <legend className="pm-cpage-label">
                  What can we help with? <span>(optional)</span>
                </legend>
                <div className="pm-cpage-tag-list">
                  {SERVICE_TAGS.map((tag) => {
                    const active = selectedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        aria-pressed={active}
                        className={
                          active
                            ? "pm-cpage-tag pm-cpage-tag--active"
                            : "pm-cpage-tag"
                        }
                        onClick={() => toggleTag(tag)}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="pm-cpage-field">
                <label htmlFor="cpage-name" className="pm-cpage-label">
                  Your name
                </label>
                <input
                  id="cpage-name"
                  type="text"
                  required
                  placeholder="e.g. Rohan Mehta"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pm-cpage-input"
                />
              </div>

              <div className="pm-cpage-field">
                <label htmlFor="cpage-contact" className="pm-cpage-label">
                  Email or WhatsApp number
                </label>
                <input
                  id="cpage-contact"
                  type="text"
                  required
                  placeholder="you@brand.com or +91..."
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="pm-cpage-input"
                />
              </div>

              <div className="pm-cpage-field">
                <label htmlFor="cpage-note" className="pm-cpage-label">
                  A quick line about your brand or goal
                </label>
                <textarea
                  id="cpage-note"
                  rows={3}
                  placeholder="Launching a new skincare line — looking for performance reels & Meta ads."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="pm-cpage-input pm-cpage-textarea"
                />
              </div>

              <button type="submit" className="pm-cpage-submit">
                <span>Send via WhatsApp</span>
                <span aria-hidden="true">→</span>
              </button>

              {submitted ? (
                <p className="pm-cpage-status" role="status">
                  WhatsApp opened with your brief. Prefer email? Write to{" "}
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
