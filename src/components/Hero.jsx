import React, { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  MapPin,
} from 'lucide-react';
import { PROFILE, WHY_ME } from '../data/resumeData';
import Interactive3DCore from './Interactive3DCore';
import { Reveal3D, Tilt3D } from './Tilt3D';

const MARQUEE_ITEMS = [
  'SAP JOULE STUDIO',
  'SERVICENOW CSA',
  'MICROSOFT AZURE',
  'WORDPRESS & CSS3',
  'PYTHON K-MEANS',
  'CISCO NETWORKING',
  'AGILE DELIVERY',
  'B.TECH CSE · 8.5 CGPA',
];

export default function Hero({ onOpenResume, motionEnabled }) {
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
      sub: 'Real Estate Platforms & Retail K-Means ML',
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
      sub: 'Gaint Pro, ServiceNow, Microsoft, Juniper & Cisco',
    },
  ];

  return (
    <section id="hero" className="hero-spatial">
      <div className="container">
        <div className="hero-spatial-grid">
          {/* Left Editorial Identity Column */}
          <div className="hero-copy-col">
            <div className="hero-coord-row">
              <span className="kicker">
                <MapPin size={12} /> {PROFILE.location.toUpperCase()}
              </span>
              <span className="hero-coord-sep">/</span>
              <span className="hero-coord-mono">PORTFOLIO · 2026</span>
            </div>

            <h1 className="hero-display-title">
              <span className="hero-name-small">Balcha Venkata Kamalesh</span>
              <span className="hero-word-solid">Software</span>
              <span className="hero-word-outline">Engineer</span>
            </h1>

            <div className="hero-role-strip">
              <span className="hero-role-chip">{PROFILE.role}</span>
              <span className="hero-company-text">@ {PROFILE.company}</span>
            </div>

            <p className="hero-lead">{PROFILE.heroStatement}</p>

            <div className="hero-cta-row">
              <a href="#projects" className="btn-aurora">
                Explore Work <ArrowDownRight size={16} />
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
                <Github size={14} /> GitHub
              </a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
                <Linkedin size={14} /> LinkedIn
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="hero-copy-btn"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Email Copied' : PROFILE.email}
              </button>
              <a
                href={PROFILE.resumePdfUrl}
                target="_blank"
                rel="noreferrer"
              >
                Resume PDF <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Right Moveable 3D Structure Stage */}
          <div className="hero-3d-col">
            <Interactive3DCore motionEnabled={motionEnabled} />
          </div>
        </div>
      </div>

      {/* Tilted Kinetic Marquee Ribbon */}
      <div className="kinetic-ribbon-wrap" aria-hidden="true">
        <div className={`kinetic-ribbon ${motionEnabled ? '' : 'kinetic-ribbon--paused'}`}>
          <div className="kinetic-ribbon-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="ribbon-token">
                <span className="ribbon-diamond" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 4 Floating 3D-Tilt Stat Monoliths */}
      <div className="container">
        <div className="stat-monolith-grid">
          {impactCards.map((card, idx) => (
            <Reveal3D key={card.title} delay={idx * 80} variant="flip">
              <Tilt3D className="stat-monolith" maxTilt={11}>
                <div className="stat-monolith-index">0{idx + 1}</div>
                <div className="stat-monolith-num gradient-text">{card.num}</div>
                <div className="stat-monolith-title">{card.title}</div>
                <div className="stat-monolith-sub">{card.sub}</div>
              </Tilt3D>
            </Reveal3D>
          ))}
        </div>
      </div>
    </section>
  );
}
