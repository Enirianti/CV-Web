import React from 'react';
import { Download, Mail, MapPin, Phone } from 'lucide-react';
import GitHubIcon from './GitHubIcon';
import { PROFILE, UI_TEXT } from '../data/portfolioData';

export default function Hero({ lang }) {
  const t = UI_TEXT[lang].hero;

  return (
    <section id="top" className="hero">
      <div className="container">
        <p className="hero-eyebrow">{PROFILE.role[lang]}</p>
        <h1 className="hero-title">{PROFILE.name}</h1>
        <p className="hero-subtitle">Java Spring Boot • .NET Core 8 • SQL Server</p>

        <p className="hero-desc" id="about">
          {PROFILE.summary[lang]}
        </p>

        <div className="hero-cta">
          <a
            href={`${import.meta.env.BASE_URL}Enirianti-CV.pdf`}
            download="Enirianti-CV.pdf"
            className="btn-primary"
          >
            <Download size={15} />
            <span>{t.ctaDownload}</span>
          </a>
          <a href="#contact" className="btn-secondary">
            <Mail size={15} />
            <span>{t.ctaContact}</span>
          </a>
        </div>

        <div className="hero-meta-row">
          <span className="meta-item">
            <MapPin size={15} />
            {PROFILE.location}
          </span>
          <a href={`mailto:${PROFILE.email}`} className="meta-item">
            <Mail size={15} />
            {PROFILE.email}
          </a>
          <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="meta-item">
            <Phone size={15} />
            {PROFILE.phone}
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="meta-item"
          >
            <GitHubIcon size={15} />
            github.com/{PROFILE.githubUsername}
          </a>
        </div>
      </div>
    </section>
  );
}
