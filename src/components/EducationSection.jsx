import React from 'react';
import { Award, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION_RESUME } from '../data/resumeData';

export default function EducationSection() {
  return (
    <section id="education" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="kicker">ACADEMIC BACKGROUND</span>
            <h2 className="display-h2">
              Education &amp;{' '}
              <span className="cursive-accent">academic milestones.</span>
            </h2>
          </div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              color: 'var(--text-muted)',
            }}
          >
            {EDUCATION_RESUME.length} Academic Degrees
          </span>
        </div>

        <div className="edu-grid-3">
          {EDUCATION_RESUME.map((ed, idx) => (
            <article
              key={ed.school}
              className={`glass-card glass-card--interactive edu-card ${
                idx === 0 ? 'edu-card--current' : ''
              }`}
            >
              <div>
                <div className="edu-card-top">
                  <span className="kicker" style={{ fontSize: '0.66rem' }}>
                    <GraduationCap size={15} />
                  </span>
                  <span className="skill-tier-tag">{ed.status}</span>
                </div>

                <h3 className="edu-school">{ed.school}</h3>
                <div className="edu-degree">{ed.degree}</div>

                <div className="edu-period">
                  <Calendar size={13} />
                  <span>{ed.period}</span>
                </div>

                <p className="edu-detail">{ed.detail}</p>
              </div>

              <div className="edu-score-box">
                <div className="edu-score-row">
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <Award size={13} color="var(--accent-primary)" />
                    CGPA SCORE
                  </span>
                  <span className="edu-cgpa-num gradient-text">
                    {ed.cgpaValue} / 10
                  </span>
                </div>
                <div className="focus-track">
                  <div className="focus-fill" style={{ width: ed.cgpaPct }} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
