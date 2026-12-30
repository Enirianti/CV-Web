import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, UI_TEXT } from '../data/portfolioData';

export default function CredentialsSection({ lang }) {
  const [copiedId, setCopiedId] = useState(null);
  const t = UI_TEXT[lang].sections;

  const handleCopy = async (id) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section id="credentials" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t.eduTitle} &amp; {t.certTitle}</h2>
          <p className="section-subtitle">{t.certSubtitle}</p>
        </div>

        <div className="stack-list">
          <div className="card">
            <div className="exp-card-top" style={{ marginBottom: 0 }}>
              <div>
                <h3 className="exp-role">{EDUCATION.degree}</h3>
                <div className="exp-company">{EDUCATION.institution}</div>
              </div>
              <span className="period-text">{EDUCATION.period}</span>
            </div>
          </div>

          <div className="two-col-grid">
            {CERTIFICATIONS.map((cert) => (
              <article key={cert.credentialId} className="card">
                <div className="cert-top">
                  <h3 className="cert-title">{cert.title}</h3>
                  <span className="tag">{cert.tag}</span>
                </div>

                <p className="cert-subtitle">
                  {cert.subtitle} · {cert.issuer}
                </p>

                <div className="cert-meta">
                  <span>
                    {t.validLabel}: {cert.valid}
                  </span>

                  <button
                    type="button"
                    className="copy-btn mono"
                    onClick={() => handleCopy(cert.credentialId)}
                    title={`${t.credentialLabel}: ${cert.credentialId}`}
                  >
                    {copiedId === cert.credentialId ? (
                      <>
                        <Check size={12} />
                        <span>{t.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>{cert.credentialId}</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
