import React, { useState } from 'react';
import { Code2, Database, Network, Search, Workflow } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/resumeData';
import SkillSphere3D from './SkillSphere3D';
import { Reveal3D, Tilt3D } from './Tilt3D';

const ICONS = {
  'web-programming': Code2,
  'databases-cloud': Database,
  networking: Network,
  methodologies: Workflow,
};

export default function SkillsMatrix({ motionEnabled }) {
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
        <Reveal3D className="section-head-asymmetric">
          <div>
            <span className="kicker">05 · CAPABILITY MATRIX</span>
            <h2 className="display-h2">
              Technical stack{' '}
              <span className="cursive-accent">in orbital motion.</span>
            </h2>
          </div>

          <label className="search-box" aria-label="Search skills">
            <Search size={15} color="var(--accent-primary)" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter skills (Azure, TCP, Java)..."
            />
          </label>
        </Reveal3D>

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

        {/* Split Layout: Draggable 3D Skill Sphere + Filterable Category Cards */}
        <div className="skills-spatial-grid">
          <Reveal3D variant="left">
            <SkillSphere3D
              categories={SKILL_CATEGORIES}
              activeCategory={filter}
              onSelectCategory={setFilter}
              motionEnabled={motionEnabled}
            />
          </Reveal3D>

          <div className="skills-stack-col">
            {categories.map((cat, idx) => {
              const Icon = ICONS[cat.id] || Code2;
              return (
                <Reveal3D key={cat.id} delay={idx * 70} variant="right">
                  <Tilt3D maxTilt={6} className="glass-panel skill-orbit-card">
                    <div className="skill-orbit-head">
                      <div>
                        <span className="kicker" style={{ fontSize: '0.62rem' }}>
                          <Icon size={13} /> {cat.eyebrow}
                        </span>
                        <h3 className="skill-orbit-title">{cat.title}</h3>
                      </div>
                      <span className="count-pill">
                        {cat.filteredItems.length}
                      </span>
                    </div>

                    <p className="skill-orbit-desc">{cat.description}</p>

                    {cat.hasPipeline && (
                      <div className="skill-pipe-box">
                        <div className="skill-pipe-label">{cat.pipelineLabel}</div>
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
                  </Tilt3D>
                </Reveal3D>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
