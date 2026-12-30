import React from 'react';
import { SKILL_GROUPS, UI_TEXT } from '../data/portfolioData';

export default function SkillsSection({ lang }) {
  const t = UI_TEXT[lang].sections;

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t.skillsTitle}</h2>
          <p className="section-subtitle">{t.skillsSubtitle}</p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="skill-group">
              <h3 className="skill-group-title">{group.title[lang]}</h3>
              <p className="skill-line">{group.items.join(' · ')}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
