import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ExternalLink, GitFork, RefreshCw, Star } from 'lucide-react';
import GitHubIcon from './GitHubIcon';
import { PROFILE, UI_TEXT } from '../data/portfolioData';

const LANGUAGE_COLORS = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#3572a5',
  Java: '#b07219',
  'C#': '#178600',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Go: '#00add8',
  PHP: '#4f5d95',
};

function formatDate(isoString, lang) {
  if (!isoString) return '';
  try {
    return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(isoString));
  } catch {
    return isoString.slice(0, 10);
  }
}

export default function GitHubSection({ lang }) {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedLang, setSelectedLang] = useState('All');

  const t = UI_TEXT[lang].sections;

  const fetchGitHub = useCallback(async (signal) => {
    setLoading(true);
    setError(false);
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, { signal }),
        fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=100`,
          { signal }
        ),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error('GitHub API request failed');
      }

      const [userData, reposData] = await Promise.all([userRes.json(), reposRes.json()]);
      setProfile(userData);
      setRepos(Array.isArray(reposData) ? reposData : []);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(true);
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchGitHub(controller.signal);
    return () => controller.abort();
  }, [fetchGitHub]);

  const sortedRepos = useMemo(() => {
    const excluded = new Set(
      (PROFILE.githubExcludedRepos || []).map((name) => name.toLowerCase())
    );
    const visible = repos.filter(
      (r) => !excluded.has((r.name || '').toLowerCase())
    );
    const nonForks = visible.filter((r) => !r.fork);
    const list = nonForks.length > 0 ? nonForks : visible;
    return [...list].sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at);
    });
  }, [repos]);

  const languages = useMemo(() => {
    const set = new Set();
    sortedRepos.forEach((repo) => {
      if (repo.language) set.add(repo.language);
    });
    return ['All', ...Array.from(set)];
  }, [sortedRepos]);

  const filteredRepos = useMemo(() => {
    if (selectedLang === 'All') return sortedRepos;
    return sortedRepos.filter((repo) => repo.language === selectedLang);
  }, [sortedRepos, selectedLang]);

  return (
    <section id="github" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t.githubTitle}</h2>
          <p className="section-subtitle">{t.githubSubtitle}</p>
        </div>

        <div className="github-bar">
          <div className="github-bar-left">
            {profile?.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt={`${PROFILE.githubUsername} GitHub avatar`}
                className="github-avatar"
              />
            ) : (
              <GitHubIcon size={22} />
            )}
            <div>
              <div className="github-bar-title">
                {profile?.name || PROFILE.name}{' '}
                <span className="mono" style={{ fontWeight: 400, color: 'var(--text-muted)' }}>
                  @{PROFILE.githubUsername}
                </span>
              </div>
              <div className="github-bar-meta">
                {sortedRepos.length > 0 ? sortedRepos.length : (profile?.public_repos ?? 0)} {t.githubReposLabel}
                {typeof profile?.followers === 'number'
                  ? ` · ${profile.followers} ${t.githubFollowersLabel}`
                  : ''}
              </div>
            </div>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <GitHubIcon size={14} />
            <span>{t.githubVisit}</span>
            <ExternalLink size={13} />
          </a>
        </div>

        {loading && <p className="github-status-text">{t.githubLoading}</p>}

        {!loading && error && (
          <div className="card">
            <p className="github-status-text" style={{ marginBottom: '0.85rem' }}>
              {t.githubError}
            </p>
            <button type="button" className="btn-secondary" onClick={() => fetchGitHub()}>
              <RefreshCw size={14} />
              <span>{t.githubRetry}</span>
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {languages.length > 1 && (
              <div className="filter-bar" role="tablist" aria-label="Filter GitHub repositories by language">
                {languages.map((item) => (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={selectedLang === item}
                    className={`filter-tab ${selectedLang === item ? 'active' : ''}`}
                    onClick={() => setSelectedLang(item)}
                  >
                    {item === 'All' ? t.githubAllLangs : item}
                  </button>
                ))}
              </div>
            )}

            {filteredRepos.length === 0 ? (
              <p className="github-status-text">{t.githubEmpty}</p>
            ) : (
              <div className="two-col-grid">
                {filteredRepos.map((repo) => (
                  <article key={repo.id} className="card github-repo-card">
                    <div>
                      <div className="github-repo-top">
                        <h3 className="github-repo-name">
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {repo.name}
                          </a>
                        </h3>
                        {repo.language && (
                          <span className="github-lang-badge">
                            <span
                              className="lang-dot"
                              style={{
                                backgroundColor:
                                  LANGUAGE_COLORS[repo.language] || 'var(--accent)',
                              }}
                            />
                            {repo.language}
                          </span>
                        )}
                      </div>

                      <p className="github-repo-desc">
                        {repo.description || t.githubNoDesc}
                      </p>
                    </div>

                    <div className="github-repo-footer">
                      <div className="github-repo-stats">
                        <span className="meta-item">
                          <Star size={13} />
                          {repo.stargazers_count}
                        </span>
                        <span className="meta-item">
                          <GitFork size={13} />
                          {repo.forks_count}
                        </span>
                        <span>
                          {formatDate(repo.pushed_at || repo.updated_at, lang)}
                        </span>
                      </div>

                      <div className="github-repo-links">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="copy-btn"
                        >
                          <GitHubIcon size={12} />
                          <span>{t.githubViewCode}</span>
                        </a>
                        {repo.homepage && (
                          <a
                            href={
                              repo.homepage.startsWith('http')
                                ? repo.homepage
                                : `https://${repo.homepage}`
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="copy-btn"
                          >
                            <ExternalLink size={12} />
                            <span>{t.githubLiveDemo}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
