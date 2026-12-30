import React, { useState } from 'react';
import { PROJECTS, UI_TEXT } from '../data/portfolioData';

export default function ProjectsSection({ lang }) {
  const [filter, setFilter] = useState('All');
  const t = UI_TEXT[lang].sections;

  const categories = [
    { key: 'All', label: t.filterAll },
    { key: 'Java', label: 'Java Spring Boot' },
    { key: '.NET', label: '.NET Core 8' },
  ];

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t.projTitle}</h2>
          <p className="section-subtitle">{t.projSubtitle}</p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by technology">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              role="tab"
              aria-selected={filter === cat.key}
              className={`filter-tab ${filter === cat.key ? 'active' : ''}`}
              onClick={() => setFilter(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="stack-list">
          {visibleProjects.map((project) => (
            <article key={project.id} className="card">
              <div className="project-head">
                <h3 className="project-title">{project.system}</h3>
                <span className="project-client">
                  {project.client} · {project.industry[lang]}
                </span>
              </div>

              <p className="project-summary">{project.summary[lang]}</p>

              <ul className="project-details">
                {project.details[lang].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="tag-list">
                {project.stack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
