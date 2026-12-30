import React from 'react';
import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION_RESUME } from '../data/resumeData';
import { Reveal3D, Tilt3D } from './Tilt3D';

function RadialGauge({ value, pct }) {
  const num = parseFloat(pct) || 85;
  const r = 34;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - num / 100);

  return (
    <div className="radial-gauge" aria-label={`CGPA ${value} out of 10`}>
      <svg viewBox="0 0 84 84" className="radial-gauge-svg">
        <defs>
          <linearGradient id="radialSkyIndigo" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
        </defs>
        <circle cx="42" cy="42" r={r} className="radial-track" />
        <circle
          cx="42"
          cy="42"
          r={r}
          className="radial-fill"
          stroke="url(#radialSkyIndigo)"
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="radial-center">
        <span className="radial-num">{value}</span>
        <span className="radial-den">/10</span>
      </div>
    </div>
  );
}

export default function EducationSection() {
  return (
    <section id="education" className="section-block">
      <div className="container">
        <Reveal3D className="section-head-asymmetric">
          <div>
            <span className="kicker">02 · ACADEMIC TRAJECTORY</span>
            <h2 className="display-h2">
              Education &amp;{' '}
              <span className="cursive-accent">academic milestones.</span>
            </h2>
          </div>
          <span className="count-pill">
            {EDUCATION_RESUME.length} Academic Degrees
          </span>
        </Reveal3D>

        {/* Alternating Vertical 3D Blueprint Spine */}
        <div className="edu-spine-wrap">
          <div className="edu-spine-line" aria-hidden="true" />

          {EDUCATION_RESUME.map((ed, idx) => {
            const side = idx % 2 === 0 ? 'left' : 'right';
            return (
              <div
                key={ed.school}
                className={`edu-spine-row edu-spine-row--${side}`}
              >
                <div className="edu-spine-node" aria-hidden="true">
                  <span className="edu-node-core" />
                </div>

                <Reveal3D
                  variant={side === 'left' ? 'left' : 'right'}
                  delay={idx * 110}
                  className="edu-spine-card-slot"
                >
                  <Tilt3D
                    maxTilt={7}
                    className={`edu-spine-card glass-panel ${
                      idx === 0 ? 'edu-spine-card--active' : ''
                    }`}
                  >
                    <div className="edu-spine-top">
                      <div>
                        <span className="kicker" style={{ fontSize: '0.64rem' }}>
                          <GraduationCap size={14} /> {ed.status}
                        </span>
                        <h3 className="edu-school">{ed.school}</h3>
                        <div className="edu-degree">{ed.degree}</div>
                        <div className="edu-period">
                          <Calendar size={12} />
                          <span>{ed.period}</span>
                        </div>
                      </div>

                      <RadialGauge value={ed.cgpaValue} pct={ed.cgpaPct} />
                    </div>

                    <p className="edu-detail">{ed.detail}</p>
                  </Tilt3D>
                </Reveal3D>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
