import React from 'react';
import { ArrowUpRight, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_RESUME,
  INTERNSHIPS_RESUME,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/resumeData';

export function ResumeModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Printable Resume Sheet"
      onClick={onClose}
    >
      <div className="resume-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="resume-sheet-head">
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                margin: 0,
              }}
            >
              {PROFILE.fullName}
            </h2>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                color: '#475569',
                marginTop: '0.35rem',
              }}
            >
              {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: '#475569',
                marginTop: '0.2rem',
              }}
            >
              {PROFILE.linkedinLabel} · {PROFILE.githubLabel}
            </div>
          </div>

          <div
            className="no-print"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              flexWrap: 'wrap',
            }}
          >
            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: '0.68rem 1.15rem',
                borderRadius: 999,
                border: '1px solid rgba(15,23,42,0.18)',
                background: '#f8fafc',
                color: '#0f172a',
                fontWeight: 600,
                fontSize: '0.82rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              Open Drive PDF <ArrowUpRight size={14} />
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-aurora"
            >
              <Printer size={15} /> Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              style={{
                width: 38,
                height: 38,
                borderRadius: 999,
                border: '1px solid rgba(15,23,42,0.2)',
                background: '#ffffff',
                color: '#0f172a',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-label="Close resume modal"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="resume-block">
          <div className="resume-block-title">Professional Summary</div>
          <p style={{ margin: 0, fontSize: '0.92rem', color: '#1e293b' }}>
            {PROFILE.summary}
          </p>
        </div>

        <div className="resume-block">
          <div className="resume-block-title">Internships</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {INTERNSHIPS_RESUME.map((item) => (
              <div key={item.org}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    flexWrap: 'wrap',
                    fontWeight: 700,
                    fontSize: '0.94rem',
                  }}
                >
                  <span>
                    {item.org} — {item.role}
                  </span>
                  <span style={{ color: '#475569', fontSize: '0.82rem' }}>
                    {item.period}
                  </span>
                </div>
                <ul
                  style={{
                    margin: '0.3rem 0 0',
                    paddingLeft: '1.15rem',
                    fontSize: '0.88rem',
                    color: '#334155',
                  }}
                >
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="resume-block">
          <div className="resume-block-title">Education</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {EDUCATION_RESUME.map((ed) => (
              <div
                key={ed.school}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  flexWrap: 'wrap',
                  fontSize: '0.9rem',
                }}
              >
                <div>
                  <strong>{ed.school}</strong> — {ed.degree} ({ed.score})
                </div>
                <span style={{ color: '#475569' }}>{ed.period}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="resume-block">
          <div className="resume-block-title">Technical Skills</div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.4rem',
              fontSize: '0.88rem',
            }}
          >
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.id}>
                <strong>{cat.title}:</strong>{' '}
                {cat.items.map((i) => i.name).join(', ')}
              </div>
            ))}
          </div>
        </div>

        <div className="resume-block">
          <div className="resume-block-title">Academic & Featured Projects</div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.55rem',
              fontSize: '0.88rem',
            }}
          >
            {PROJECTS.slice(0, 2).map((p) => (
              <div key={p.id}>
                <strong>{p.title}</strong>
                <div style={{ color: '#334155' }}>{p.summary}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="resume-block">
          <div className="resume-block-title">Certifications</div>
          <ul
            style={{
              margin: 0,
              paddingLeft: '1.15rem',
              fontSize: '0.88rem',
              color: '#1e293b',
            }}
          >
            {CERTIFICATIONS.map((c) => (
              <li key={c.index}>
                {c.title} — {c.date}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function WorkLightboxModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div
        className="glass-card lightbox-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '1rem',
          }}
        >
          <div>
            <span className="kicker">{project.category}</span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.45rem, 3vw, 2rem)',
                margin: '0.4rem 0 0',
              }}
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="icon-pill-btn"
            style={{ width: 36, height: 36, padding: 0, justifyContent: 'center' }}
            aria-label="Close project case study"
          >
            <X size={16} />
          </button>
        </div>

        <p style={{ color: 'var(--text-muted)', marginTop: '0.8rem' }}>
          {project.summary}
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: '0.75rem',
            marginTop: '1rem',
          }}
        >
          {project.cardStats.map((s) => (
            <div key={s.num} className="gauge-box">
              <div className="gauge-label">{s.num}</div>
              <div style={{ fontSize: '0.82rem', marginTop: 4 }}>{s.text}</div>
            </div>
          ))}
        </div>

        <div className="beat-stepper">
          {project.beats.map((b) => (
            <div key={b.label} className="beat-step-btn">
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: 'var(--accent-primary)',
                  marginBottom: 4,
                }}
              >
                {b.label}
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                {b.text}
              </div>
            </div>
          ))}
        </div>

        <div className="soft-chips" style={{ marginTop: '1.15rem' }}>
          {project.tags.map((tag) => (
            <span key={tag} className="soft-chip">
              {tag}
            </span>
          ))}
        </div>

        <div
          style={{
            marginTop: '1.4rem',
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
            View Repository <ArrowUpRight size={15} />
          </a>
          <button type="button" onClick={onClose} className="btn-glass">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
