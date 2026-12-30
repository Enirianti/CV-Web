import React, { useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { UI_TEXT } from '../data/portfolioData';

export default function Navbar({ lang, setLang, theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = UI_TEXT[lang].nav;

  const navItems = [
    { href: '#experience', label: t.experience },
    { href: '#projects', label: t.projects },
    { href: '#github', label: t.github },
    { href: '#skills', label: t.skills },
    { href: '#credentials', label: t.credentials },
    { href: '#contact', label: t.contact },
  ];

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'id' : 'en'));

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          Enirianti
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="lang-btn"
            onClick={toggleLang}
            title="Switch language"
            aria-label="Switch language"
          >
            <Globe size={14} />
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
