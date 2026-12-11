import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS } from '../data/resumeData';

export default function ProjectStudio({ onSelectProject }) {
  const [projectIdx, setProjectIdx] = useState(0);
  const [beatIdx, setBeatIdx] = useState(0);
  const [tabIdx, setTabIdx] = useState(0);
  const [statusIdx, setStatusIdx] = useState(0);

  const project = PROJECTS[projectIdx];
  const activeTab = project.tabs[tabIdx] || project.tabs[0];

  useEffect(() => {
    setBeatIdx(0);
    setTabIdx(0);
    setStatusIdx(0);
  }, [projectIdx]);

  return (
    <section id="projects" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="kicker">INTERACTIVE PROJECT STUDIO</span>
            <h2 className="display-h2">
              Ideas engineered{' '}
              <span className="cursive-accent">from problem to code.</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            className="btn-glass"
          >
            <Layers size={15} /> Open Full Case Study
          </button>
        </div>

        <div className="project-selector-row">
          {PROJECTS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setProjectIdx(idx)}
              className={`project-select-card ${
                idx === projectIdx ? 'project-select-card--active' : ''
              }`}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: 'var(--accent-primary)',
                }}
              >
                <span>{item.index}</span>
                <span>{item.period}</span>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  marginTop: '0.4rem',
                }}
              >
                {item.title}
              </div>
              <div
                style={{
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)',
                  marginTop: '0.25rem',
                }}
              >
                {item.stackLine}
              </div>
            </button>
          ))}
        </div>

        <div className="glass-card studio-shell">
          <div>
            <span className="kicker">{project.category}</span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.5rem, 2.8vw, 2.15rem)',
                margin: '0.45rem 0 0.6rem',
                lineHeight: 1.15,
              }}
            >
              {project.title}
            </h3>
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.94rem',
                margin: 0,
              }}
            >
              {project.hook}
            </p>

            <div className="beat-stepper">
              {project.beats.map((beat, idx) => (
                <button
                  key={beat.label}
                  type="button"
                  onClick={() => setBeatIdx(idx)}
                  className={`beat-step-btn ${
                    idx === beatIdx ? 'beat-step-btn--active' : ''
                  }`}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      letterSpacing: '0.14em',
                      color: 'var(--accent-primary)',
                      marginBottom: '0.3rem',
                    }}
                  >
                    0{idx + 1} · {beat.label}
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                    {beat.text}
                  </div>
                </button>
              ))}
            </div>

            <div className="soft-chips" style={{ marginTop: '1.2rem' }}>
              {project.tags.map((tag) => (
                <span key={tag} className="soft-chip">
                  {tag}
                </span>
              ))}
            </div>

            <div
              style={{
                marginTop: '1.35rem',
                display: 'flex',
                gap: '0.75rem',
                flexWrap: 'wrap',
              }}
            >
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-aurora"
              >
                GitHub Repository <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="btn-glass"
              >
                Inspect Highlights
              </button>
            </div>
          </div>

          <div className="sandbox-window">
            <div className="sandbox-bar">
              <div className="win-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: '#94a3b8',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {project.browserUrl}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.64rem',
                  color: '#38bdf8',
                }}
              >
                SANDBOX
              </span>
            </div>

            <div className="sandbox-body">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.65rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    color: '#93c5fd',
                  }}
                >
                  {project.browserLabel}
                </span>

                <div className="segmented-tabs" style={{ marginBottom: 0 }}>
                  {project.tabs.map((tab, idx) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setTabIdx(idx);
                        setStatusIdx(0);
                      }}
                      className={`segmented-tab ${
                        idx === tabIdx ? 'segmented-tab--active' : ''
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                  gap: '0.65rem',
                }}
              >
                <div
                  style={{
                    padding: '0.75rem',
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(148,163,184,0.14)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.62rem',
                      color: '#94a3b8',
                    }}
                  >
                    {activeTab.sourceLabel}
                  </div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: 3 }}>
                    {activeTab.sourceValue}
                  </div>
                </div>
                <div
                  style={{
                    padding: '0.75rem',
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(148,163,184,0.14)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.62rem',
                      color: '#94a3b8',
                    }}
                  >
                    {activeTab.ruleLabel}
                  </div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: 3 }}>
                    {activeTab.ruleValue}
                  </div>
                </div>
              </div>

              <div className="pipe-flow">
                {activeTab.pipeline.map((step, idx) => (
                  <React.Fragment key={step}>
                    <span className="pipe-chip">{step}</span>
                    {idx < activeTab.pipeline.length - 1 && (
                      <ArrowRight size={13} color="#38bdf8" />
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {activeTab.statuses.map((st, idx) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusIdx(idx)}
                    style={{
                      padding: '0.28rem 0.65rem',
                      borderRadius: 999,
                      border:
                        idx === statusIdx
                          ? '1px solid #38bdf8'
                          : '1px solid rgba(148,163,184,0.2)',
                      background:
                        idx === statusIdx
                          ? 'rgba(56,189,248,0.16)'
                          : 'transparent',
                      color: idx === statusIdx ? '#ffffff' : '#94a3b8',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.66rem',
                    }}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <pre className="code-block">
                <code>{activeTab.code}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
