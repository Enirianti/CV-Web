import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import GitHubSection from './components/GitHubSection';
import SkillsSection from './components/SkillsSection';
import CredentialsSection from './components/CredentialsSection';
import ContactSection from './components/ContactSection';
import { UI_TEXT } from './data/portfolioData';

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('portfolio_lang') || 'en');
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio_theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('portfolio_lang', lang);
  }, [lang]);

  return (
    <div>
      <Navbar lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      <main>
        <Hero lang={lang} />
        <ExperienceSection lang={lang} />
        <ProjectsSection lang={lang} />
        <GitHubSection lang={lang} />
        <SkillsSection lang={lang} />
        <CredentialsSection lang={lang} />
        <ContactSection lang={lang} />
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <span>{UI_TEXT[lang].sections.footerText}</span>
          <span>© {new Date().getFullYear()} Enirianti</span>
        </div>
      </footer>
    </div>
  );
}
