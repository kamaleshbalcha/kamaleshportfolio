import React, { useState } from 'react';
import {
  ArrowUpRight,
  Camera,
  GraduationCap,
  Languages,
  MapPin,
  RotateCw,
  Sparkles,
} from 'lucide-react';
import { ABOUT, PROFILE } from '../data/resumeData';
import { Reveal3D, Tilt3D } from './Tilt3D';

const TABS = [
  { id: 'story', label: 'Story' },
  { id: 'focus', label: 'Current Focus' },
  { id: 'strengths', label: 'Strengths' },
];

const FOCUS_BARS = [
  { label: 'Web Engineering (HTML5 · CSS3 · WordPress)', pct: '92%' },
  { label: 'ServiceNow ITSM & Change Management', pct: '86%' },
  { label: 'Enterprise Networking (TCP/IP · Cisco · Juniper)', pct: '84%' },
  { label: 'Python Analytics & MySQL DBMS', pct: '78%' },
];

export default function AboutSection({ onOpenResume }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [activeTab, setActiveTab] = useState('story');

  return (
    <section id="about" className="section-block">
      <div className="container">
        <Reveal3D className="section-head-asymmetric">
          <div>
            <span className="kicker">01 · IDENTITY PROFILE</span>
            <h2 className="display-h2">
              Beyond the code,{' '}
              <span className="cursive-accent">always evolving.</span>
            </h2>
          </div>
          <p className="section-head-note">
            Hover the 3D portrait monolith to tilt it in space — click it to flip
            180° for a quick engineering dossier.
          </p>
        </Reveal3D>

        <div className="about-spatial-grid">
          {/* Interactive 3D Flippable Portrait Monolith */}
          <Reveal3D variant="left">
            <Tilt3D maxTilt={8} glare={!flipped} className="flip-stage-tilt">
              <div
                className={`portrait-flip-scene ${
                  flipped ? 'portrait-flip-scene--flipped' : ''
                }`}
                onClick={() => setFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFlipped((f) => !f);
                  }
                }}
                aria-label="Flip portrait card for dossier"
              >
                {/* FRONT FACE */}
                <div className="portrait-face portrait-face--front">
                  {!imgFailed ? (
                    <img
                      src={PROFILE.portraitImage}
                      alt={PROFILE.fullName}
                      onError={() => setImgFailed(true)}
                      className="portrait-img"
                    />
                  ) : (
                    <div className="about-photo-placeholder">
                      <div className="about-photo-monogram">BK</div>
                      <span className="kicker">
                        <Camera size={14} /> Portrait Slot Ready
                      </span>
                    </div>
                  )}

                  <div className="portrait-front-scrim" />

                  <div className="portrait-flip-hint">
                    <RotateCw size={12} /> Click to flip 3D
                  </div>

                  <div className="portrait-front-caption">
                    <div className="portrait-front-name">{PROFILE.fullName}</div>
                    <div className="portrait-front-sub">
                      <span className="pulse-dot" />
                      {PROFILE.company}
                    </div>
                  </div>
                </div>

                {/* BACK FACE (3D Dossier) */}
                <div className="portrait-face portrait-face--back">
                  <div className="dossier-head">
                    <span className="kicker">
                      <Sparkles size={13} /> QUICK DOSSIER
                    </span>
                    <span className="portrait-flip-hint-inline">
                      <RotateCw size={12} /> Flip back
                    </span>
                  </div>

                  <div className="dossier-grid">
                    <div className="dossier-item">
                      <span className="dossier-label">ROLE</span>
                      <span className="dossier-val">{PROFILE.role}</span>
                    </div>
                    <div className="dossier-item">
                      <span className="dossier-label">COMPANY</span>
                      <span className="dossier-val">{PROFILE.company}</span>
                    </div>
                    <div className="dossier-item">
                      <span className="dossier-label">
                        <GraduationCap size={12} /> UNIVERSITY
                      </span>
                      <span className="dossier-val">
                        KL Deemed to be University · 8.5 CGPA
                      </span>
                    </div>
                    <div className="dossier-item">
                      <span className="dossier-label">
                        <MapPin size={12} /> BASE
                      </span>
                      <span className="dossier-val">{PROFILE.location}</span>
                    </div>
                    <div className="dossier-item">
                      <span className="dossier-label">
                        <Languages size={12} /> LANGUAGES
                      </span>
                      <span className="dossier-val">{PROFILE.languages}</span>
                    </div>
                  </div>

                  <div className="soft-chips">
                    {PROFILE.softSkills.map((s) => (
                      <span key={s} className="soft-chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Tilt3D>
          </Reveal3D>

          {/* Right Tabbed Narrative Deck */}
          <Reveal3D variant="right" delay={100} className="about-console glass-panel">
            <div className="console-topbar">
              <div className="segmented-tabs" role="tablist" aria-label="About tabs">
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`segmented-tab ${
                      activeTab === t.id ? 'segmented-tab--active' : ''
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <span className="console-badge">CSE · 2027</span>
            </div>

            <div className="console-body">
              {activeTab === 'story' && (
                <div className="about-tab-pane" key="story">
                  <h3 className="about-greeting">{ABOUT.greeting}</h3>
                  <div className="about-paragraphs">
                    {ABOUT.paragraphs.map((p) => (
                      <p key={p} className="about-paragraph">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'focus' && (
                <div className="about-tab-pane" key="focus">
                  <h3 className="about-greeting">Where I spend my energy</h3>
                  <div className="focus-bars-stack">
                    {FOCUS_BARS.map((bar) => (
                      <div key={bar.label} className="focus-bar-row">
                        <div className="focus-bar-meta">
                          <span>{bar.label}</span>
                          <span className="gradient-text">{bar.pct}</span>
                        </div>
                        <div className="focus-track">
                          <div
                            className="focus-fill"
                            style={{ width: bar.pct }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'strengths' && (
                <div className="about-tab-pane" key="strengths">
                  <h3 className="about-greeting">Collaboration &amp; traits</h3>
                  <div className="strengths-grid">
                    {PROFILE.softSkills.map((s, idx) => (
                      <div key={s} className="strength-tile">
                        <span className="strength-idx">0{idx + 1}</span>
                        <span className="strength-name">{s}</span>
                      </div>
                    ))}
                  </div>
                  <div className="about-lang-row">
                    <Languages size={16} color="var(--accent-primary)" />
                    <span>
                      <strong>Languages:</strong> {PROFILE.languages}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="about-console-actions">
              <button
                type="button"
                onClick={onOpenResume}
                className="btn-aurora"
              >
                Open Full Resume <ArrowUpRight size={15} />
              </button>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-glass"
              >
                LinkedIn <ArrowUpRight size={15} />
              </a>
            </div>
          </Reveal3D>
        </div>
      </div>
    </section>
  );
}
