import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Box, Layers } from 'lucide-react';
import { PROJECTS } from '../data/resumeData';
import { Reveal3D, Tilt3D } from './Tilt3D';

export default function ProjectStudio({ onSelectProject }) {
  const [projectIdx, setProjectIdx] = useState(0);
  const [beatIdx, setBeatIdx] = useState(0);
  const [tabIdx, setTabIdx] = useState(0);
  const [statusIdx, setStatusIdx] = useState(0);
  const [exploded, setExploded] = useState(false);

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
        <Reveal3D className="section-head-asymmetric">
          <div>
            <span className="kicker">04 · INTERACTIVE PROJECT LAB</span>
            <h2 className="display-h2">
              Ideas engineered{' '}
              <span className="cursive-accent">in 3D architecture.</span>
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              className={`motion-toggle-btn ${exploded ? 'motion-toggle-btn--on' : ''}`}
            >
              <Box size={14} />
              <span>{exploded ? 'Flatten Layers' : '3D Explode View'}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="btn-glass"
            >
              <Layers size={15} /> Full Case Study
            </button>
          </div>
        </Reveal3D>

        {/* Project Switcher Tabs */}
        <div className="project-prism-tabs">
          {PROJECTS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setProjectIdx(idx)}
              className={`project-prism-card ${
                idx === projectIdx ? 'project-prism-card--active' : ''
              }`}
            >
              <div className="project-prism-meta">
                <span>PROJECT {item.index}</span>
                <span>{item.period}</span>
              </div>
              <div className="project-prism-title">{item.title}</div>
              <div className="project-prism-stack">{item.stackLine}</div>
            </button>
          ))}
        </div>

        {/* Main Studio Stage */}
        <div className="studio-spatial-grid">
          {/* Narrative & Beat Stepper */}
          <Reveal3D variant="left" className="glass-panel studio-narrative-panel">
            <span className="kicker">{project.category}</span>
            <h3 className="studio-project-title">{project.title}</h3>
            <p className="studio-project-hook">{project.hook}</p>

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
                  <div className="beat-label">
                    0{idx + 1} · {beat.label}
                  </div>
                  <div className="beat-text">{beat.text}</div>
                </button>
              ))}
            </div>

            <div className="soft-chips">
              {project.tags.map((tag) => (
                <span key={tag} className="soft-chip">
                  {tag}
                </span>
              ))}
            </div>

            <div className="studio-cta-row">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-aurora"
              >
                GitHub Repo <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="btn-glass"
              >
                Inspect Highlights
              </button>
            </div>
          </Reveal3D>

          {/* 3D Isometric / Explodable Sandbox Window */}
          <Reveal3D variant="right" delay={100} className="sandbox-3d-wrap">
            <Tilt3D maxTilt={exploded ? 4 : 6} glare={!exploded}>
              <div
                className={`sandbox-3d-stack ${
                  exploded ? 'sandbox-3d-stack--exploded' : ''
                }`}
              >
                {/* Layer 1: Header & Tabs */}
                <div className="sandbox-layer sandbox-layer--1">
                  <div className="sandbox-bar">
                    <div className="win-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className="sandbox-url">{project.browserUrl}</span>
                    <span className="sandbox-tag">
                      {exploded ? 'LAYER 01 · SHELL' : 'SANDBOX'}
                    </span>
                  </div>
                  <div className="sandbox-layer-row">
                    <span className="sandbox-label">{project.browserLabel}</span>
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
                </div>

                {/* Layer 2: Specs & Pipeline */}
                <div className="sandbox-layer sandbox-layer--2">
                  {exploded && (
                    <div className="exploded-layer-label">LAYER 02 · PIPELINE</div>
                  )}
                  <div className="sandbox-meta-grid">
                    <div className="sandbox-meta-box">
                      <div className="sandbox-meta-k">{activeTab.sourceLabel}</div>
                      <div className="sandbox-meta-v">{activeTab.sourceValue}</div>
                    </div>
                    <div className="sandbox-meta-box">
                      <div className="sandbox-meta-k">{activeTab.ruleLabel}</div>
                      <div className="sandbox-meta-v">{activeTab.ruleValue}</div>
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

                  <div className="sandbox-status-row">
                    {activeTab.statuses.map((st, idx) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusIdx(idx)}
                        className={`sandbox-status-pill ${
                          idx === statusIdx ? 'sandbox-status-pill--active' : ''
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Layer 3: Live Code */}
                <div className="sandbox-layer sandbox-layer--3">
                  {exploded && (
                    <div className="exploded-layer-label">LAYER 03 · SOURCE</div>
                  )}
                  <pre className="code-block">
                    <code>{activeTab.code}</code>
                  </pre>
                </div>
              </div>
            </Tilt3D>
          </Reveal3D>
        </div>
      </div>
    </section>
  );
}
