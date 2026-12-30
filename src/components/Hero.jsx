import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PROFILE, WHY_ME } from '../data/resumeData';

const FOCUS_BARS = [
  { label: 'Web Engineering (HTML · CSS · WordPress)', pct: '92%' },
  { label: 'ServiceNow ITSM & Change Management', pct: '86%' },
  { label: 'Networking (TCP/IP · Packet Tracer · Juniper)', pct: '84%' },
  { label: 'Python Analytics & MySQL DBMS', pct: '78%' },
];

export default function Hero({ onOpenResume }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const impactCards = [
    {
      num: WHY_ME.leftMetrics[0].value,
      title: 'Featured Projects',
      sub: 'Real Estate Websites & Retail K-Means Clustering',
    },
    {
      num: WHY_ME.leftMetrics[1].value,
      title: 'Verified Certifications',
      sub: 'SAP Joule Studio, ServiceNow CSA, Azure, Cisco & Cambridge',
    },
    {
      num: WHY_ME.rightMetrics[0].value,
      title: 'B.Tech CSE CGPA',
      sub: 'KL Deemed to be University (2023–2027)',
    },
    {
      num: WHY_ME.rightMetrics[1].value,
      title: 'Industry Internships',
      sub: 'Gaint Pro, ServiceNow, Microsoft, Juniper, Cisco',
    },
  ];

  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div>
            <span className="status-pill">
              <span className="pulse-dot" />
              Open to 2027 Software &amp; Cloud Roles · {PROFILE.location}
            </span>

            <h1 className="hero-h1">
              Hi, I&apos;m{' '}
              <span className="gradient-text">{PROFILE.fullName}</span>
            </h1>

            <div className="hero-role-row">
              <span className="hero-role-badge">
                Associate Software Engineer
              </span>
            </div>

            <p className="hero-summary">{PROFILE.summary}</p>

            {/* Exactly 2 Hero CTA Buttons */}
            <div className="hero-cta-row">
              <a href="#projects" className="btn-aurora">
                Explore Projects <ArrowUpRight size={16} />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="btn-glass"
              >
                <FileText size={16} /> Interactive Resume
              </button>
            </div>

            <div className="hero-social-strip">
              <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
                <Github
                  size={14}
                  style={{ verticalAlign: '-2px', marginRight: 5 }}
                />
                GitHub
              </a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
                <Linkedin
                  size={14}
                  style={{ verticalAlign: '-2px', marginRight: 5 }}
                />
                LinkedIn
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                style={{
                  border: 'none',
                  background: 'transparent',
                  padding: 0,
                  color: 'inherit',
                  fontFamily: 'inherit',
                  fontSize: 'inherit',
                }}
              >
                {copied ? (
                  <>
                    <Check
                      size={14}
                      style={{ verticalAlign: '-2px', marginRight: 5 }}
                    />
                    Copied {PROFILE.email}
                  </>
                ) : (
                  <>
                    <Copy
                      size={14}
                      style={{ verticalAlign: '-2px', marginRight: 5 }}
                    />
                    {PROFILE.email}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Studio Identity Pass (No Core Credentials box) */}
          <aside className="glass-card telemetry-card">
            <div className="telemetry-top">
              <span className="kicker" style={{ fontSize: '0.66rem' }}>
                <Sparkles size={13} /> ENGINEER STUDIO PASS
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: 'var(--text-muted)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                }}
              >
                <MapPin size={12} /> Hyderabad, India
              </span>
            </div>

            <div className="telemetry-avatar-row">
              <div className="telemetry-avatar">
                {!imgFailed ? (
                  <img
                    src={PROFILE.portraitImage}
                    alt={PROFILE.fullName}
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  'BK'
                )}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '1.1rem',
                  }}
                >
                  {PROFILE.company}
                </div>
                <div
                  style={{
                    fontSize: '0.84rem',
                    color: 'var(--accent-primary)',
                    fontWeight: 600,
                  }}
                >
                  Associate Software Engineer
                </div>
              </div>
            </div>

            <div className="telemetry-single-gauge">
              <div>
                <div className="gauge-label">KL DEEMED TO BE UNIVERSITY</div>
                <div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: 2 }}>
                  B.Tech CSE (Expected 2027)
                </div>
              </div>
              <div className="gauge-val gradient-text">8.5 / 10</div>
            </div>

            <div className="telemetry-focus-bars">
              {FOCUS_BARS.map((bar) => (
                <div key={bar.label} className="focus-bar-row">
                  <div className="focus-bar-meta">
                    <span>{bar.label}</span>
                    <span>{bar.pct}</span>
                  </div>
                  <div className="focus-track">
                    <div className="focus-fill" style={{ width: bar.pct }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="studio-signature-bar">
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.64rem',
                  letterSpacing: '0.14em',
                  color: 'var(--text-subtle)',
                }}
              >
                PORTFOLIO · 2026
              </span>
              <span className="studio-signature-text">{PROFILE.signature}</span>
            </div>
          </aside>
        </div>

        {/* 4-Tile Kinetic Impact Strip */}
        <div className="bento-4" style={{ marginTop: '2.5rem' }}>
          {impactCards.map((card) => (
            <div
              key={card.title}
              className="glass-card glass-card--interactive bento-stat-card"
            >
              <div className="bento-stat-num gradient-text">{card.num}</div>
              <div>
                <div className="bento-stat-title">{card.title}</div>
                <div className="bento-stat-sub">{card.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
