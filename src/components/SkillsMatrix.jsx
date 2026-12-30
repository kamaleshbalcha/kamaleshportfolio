import React, { useState } from 'react';
import { Code2, Database, Network, Search, Workflow } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/resumeData';

const ICONS = {
  'web-programming': Code2,
  'databases-cloud': Database,
  networking: Network,
  methodologies: Workflow,
};

export default function SkillsMatrix() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const normalizedQuery = search.trim().toLowerCase();

  const categories = SKILL_CATEGORIES.filter(
    (c) => filter === 'all' || c.id === filter
  )
    .map((cat) => ({
      ...cat,
      filteredItems: normalizedQuery
        ? cat.items.filter(
            (i) =>
              i.name.toLowerCase().includes(normalizedQuery) ||
              i.tier.toLowerCase().includes(normalizedQuery)
          )
        : cat.items,
    }))
    .filter((cat) => cat.filteredItems.length > 0 || !normalizedQuery);

  return (
    <section id="skills" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="kicker">SKILLS & CAPABILITIES</span>
            <h2 className="display-h2">
              Technical stack{' '}
              <span className="cursive-accent">built for versatility.</span>
            </h2>
          </div>

          <label className="search-box" aria-label="Search skills">
            <Search size={15} color="var(--accent-primary)" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter skills (e.g. Azure, TCP, Java)..."
            />
          </label>
        </div>

        <div className="skills-toolbar">
          <div className="segmented-tabs" style={{ marginBottom: 0, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`segmented-tab ${
                filter === 'all' ? 'segmented-tab--active' : ''
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`segmented-tab ${
                  filter === cat.id ? 'segmented-tab--active' : ''
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="skills-grid-2">
          {categories.map((cat) => {
            const Icon = ICONS[cat.id] || Code2;
            return (
              <article
                key={cat.id}
                className="glass-card glass-card--interactive skill-bento-card"
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                  }}
                >
                  <div>
                    <span className="kicker" style={{ fontSize: '0.64rem' }}>
                      <Icon size={13} /> {cat.eyebrow}
                    </span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.35rem',
                        margin: '0.35rem 0 0',
                      }}
                    >
                      {cat.title}
                    </h3>
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: 'var(--text-subtle)',
                    }}
                  >
                    {cat.filteredItems.length} items
                  </span>
                </div>

                <p
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.88rem',
                    margin: 0,
                  }}
                >
                  {cat.description}
                </p>

                {cat.hasPipeline && (
                  <div
                    style={{
                      padding: '0.85rem',
                      borderRadius: 14,
                      background: 'var(--bg-pill)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.62rem',
                        color: 'var(--accent-primary)',
                        marginBottom: '0.5rem',
                      }}
                    >
                      {cat.pipelineLabel}
                    </div>
                    <div className="pipe-flow">
                      {cat.pipelineSteps.map((s) => (
                        <span key={s.step} className="pipe-chip">
                          {s.step}: {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="skill-pill-matrix">
                  {cat.filteredItems.map((item) => (
                    <span key={item.name} className="skill-token">
                      <span>{item.name}</span>
                      <span className="skill-tier-tag">{item.tier}</span>
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
