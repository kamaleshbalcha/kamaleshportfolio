import React, { useState } from 'react';
import { ArrowUpRight, Camera, Languages, Sparkles } from 'lucide-react';
import { ABOUT, PROFILE } from '../data/resumeData';

export default function AboutSection({ onOpenResume }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="kicker">ABOUT ME</span>
            <h2 className="display-h2">
              Engineering mindset,{' '}
              <span className="cursive-accent">built for real impact.</span>
            </h2>
          </div>
        </div>

        <div className="about-split-grid">
          <div className="glass-card about-photo-card">
            <div className="about-photo-frame">
              {!imgFailed ? (
                <img
                  src={PROFILE.portraitImage}
                  alt={PROFILE.fullName}
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <div className="about-photo-placeholder">
                  <div className="about-photo-monogram">BK</div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <Camera size={14} /> Portrait Slot Ready
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.8rem',
                      color: 'var(--text-muted)',
                      maxWidth: '240px',
                      textAlign: 'center',
                    }}
                  >
                    Place your photo at <code>public/profile.jpg</code> to
                    display it here automatically.
                  </p>
                </div>
              )}

              <div className="about-photo-badge">
                <span className="pulse-dot" />
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                    }}
                  >
                    {PROFILE.fullName}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    {PROFILE.company} · {PROFILE.location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card about-panel">
            <div>
              <span className="kicker">
                <Sparkles size={13} /> MY STORY
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.45rem',
                  margin: '0.45rem 0 0.85rem',
                }}
              >
                {ABOUT.greeting}
              </h3>

              <div className="about-paragraphs">
                {ABOUT.paragraphs.map((p) => (
                  <p key={p} className="about-paragraph">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.12em',
                  color: 'var(--text-subtle)',
                  marginBottom: '0.55rem',
                }}
              >
                CORE STRENGTHS
              </div>
              <div className="soft-chips">
                {PROFILE.softSkills.map((s) => (
                  <span key={s} className="soft-chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.86rem',
                color: 'var(--text-muted)',
              }}
            >
              <Languages size={16} color="var(--accent-primary)" />
              <span>
                <strong>Languages:</strong> {PROFILE.languages}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={onOpenResume}
                className="btn-aurora"
              >
                View Full Resume <ArrowUpRight size={15} />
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
          </div>
        </div>
      </div>
    </section>
  );
}
