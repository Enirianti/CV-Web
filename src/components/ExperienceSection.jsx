import React from 'react';
import { EXPERIENCE, UI_TEXT } from '../data/portfolioData';

export default function ExperienceSection({ lang }) {
  const t = UI_TEXT[lang].sections;

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t.expTitle}</h2>
          <p className="section-subtitle">{t.expSubtitle}</p>
        </div>

        {EXPERIENCE.map((exp) => (
          <article key={exp.id} className="card">
            <div className="exp-card-top">
              <div>
                <h3 className="exp-role">{exp.role}</h3>
                <div className="exp-company">
                  {exp.company} · {exp.location}
                </div>
              </div>
              <span className="period-text">{exp.period}</span>
            </div>

            <ul className="clean-list">
              {exp.highlights[lang].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className="tag-list">
              {exp.devopsTools.map((tool) => (
                <span key={tool} className="tag">
                  {tool}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
