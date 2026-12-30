import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PROFILE, UI_TEXT } from '../data/portfolioData';

export default function ContactSection({ lang }) {
  const [copiedField, setCopiedField] = useState(null);
  const t = UI_TEXT[lang].sections;

  const copyValue = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t.contactTitle}</h2>
          <p className="section-subtitle">{t.contactSubtitle}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-row">
            <div>
              <div className="contact-label">Email</div>
              <a href={`mailto:${PROFILE.email}`} className="contact-value">
                {PROFILE.email}
              </a>
            </div>
            <button
              type="button"
              className="copy-btn"
              onClick={() => copyValue('email', PROFILE.email)}
            >
              {copiedField === 'email' ? (
                <>
                  <Check size={12} />
                  <span>{t.copied}</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>{t.copyEmail}</span>
                </>
              )}
            </button>
          </div>

          <div className="contact-row">
            <div>
              <div className="contact-label">Phone / WhatsApp</div>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="contact-value"
              >
                {PROFILE.phone}
              </a>
            </div>
            <button
              type="button"
              className="copy-btn"
              onClick={() => copyValue('phone', PROFILE.phone)}
            >
              {copiedField === 'phone' ? (
                <>
                  <Check size={12} />
                  <span>{t.copied}</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>{t.copyPhone}</span>
                </>
              )}
            </button>
          </div>

          <div className="contact-row">
            <div>
              <div className="contact-label">GitHub</div>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-value"
              >
                github.com/{PROFILE.githubUsername}
              </a>
            </div>
            <button
              type="button"
              className="copy-btn"
              onClick={() => copyValue('github', PROFILE.github)}
            >
              {copiedField === 'github' ? (
                <>
                  <Check size={12} />
                  <span>{t.copied}</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>{t.copyGithub}</span>
                </>
              )}
            </button>
          </div>

          <div className="contact-row">
            <div>
              <div className="contact-label">Location</div>
              <div className="contact-value">{PROFILE.location}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
