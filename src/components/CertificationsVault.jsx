import React, { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Calendar,
  RotateCw,
  ShieldCheck,
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/resumeData';
import { Reveal3D, Tilt3D } from './Tilt3D';

function CertFlipCard({ cert, featured, delay }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <Reveal3D
      delay={delay}
      variant="flip"
      className={featured ? 'cert-span-featured' : ''}
    >
      <Tilt3D maxTilt={8} glare={!flipped} className="cert-tilt-outer">
        <div
          className={`cert-flip-scene ${flipped ? 'cert-flip-scene--flipped' : ''}`}
          onClick={(e) => {
            if (e.target.closest('a')) return;
            setFlipped((f) => !f);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
          aria-label={`${cert.title} — click to flip card`}
        >
          {/* FRONT */}
          <article className={`cert-face cert-face--front glass-panel ${featured ? 'cert-face--featured' : ''}`}>
            <div className="cert-face-top">
              <div className="cert-icon-orb">
                <Award size={18} />
              </div>
              <div className="cert-top-badges">
                <span className="soft-chip cert-date-chip">
                  <Calendar size={11} /> {cert.date}
                </span>
                <span className="cert-flip-pill" aria-hidden="true">
                  <RotateCw size={11} />
                </span>
              </div>
            </div>

            <div className="cert-front-body">
              <span className="cert-index-tag">CREDENTIAL #{cert.index}</span>
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-subtitle">{cert.subtitle}</p>
            </div>

            <div className="cert-face-foot">
              <span className="cert-verified-pill">
                <ShieldCheck size={14} /> {cert.status}
              </span>
              <a
                href={cert.certificateUrl}
                target="_blank"
                rel="noreferrer"
                className="cert-view-link"
              >
                View Certificate <ArrowUpRight size={13} />
              </a>
            </div>
          </article>

          {/* BACK */}
          <div className="cert-face cert-face--back glass-panel">
            <div className="cert-face-top">
              <span className="kicker" style={{ fontSize: '0.62rem' }}>
                <ShieldCheck size={13} /> VERIFIED RECORD
              </span>
              <span className="cert-flip-pill">
                <RotateCw size={11} /> Back
              </span>
            </div>

            <div className="cert-back-body">
              <div className="cert-back-title">{cert.title}</div>
              <div className="cert-back-meta">
                <div>
                  <span className="dossier-label">ISSUED</span>
                  <span className="dossier-val">{cert.date}</span>
                </div>
                <div>
                  <span className="dossier-label">STATUS</span>
                  <span className="dossier-val">{cert.status}</span>
                </div>
              </div>
              <p className="cert-back-note">{cert.subtitle}</p>
            </div>

            <a
              href={cert.certificateUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-aurora cert-back-btn"
            >
              Open Official Certificate <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </Tilt3D>
    </Reveal3D>
  );
}

export default function CertificationsVault() {
  return (
    <section id="certifications" className="section-block">
      <div className="container">
        <Reveal3D className="section-head-asymmetric">
          <div>
            <span className="kicker">06 · CREDENTIAL VAULT</span>
            <h2 className="display-h2">
              Verified certifications{' '}
              <span className="cursive-accent">&amp; badges.</span>
            </h2>
          </div>
          <div className="cert-head-right">
            <span className="count-pill">
              {CERTIFICATIONS.length} Verified Credentials
            </span>
            <span className="cert-tip-mono">Click any card to flip in 3D</span>
          </div>
        </Reveal3D>

        <div className="certs-bento-grid">
          {CERTIFICATIONS.map((cert, idx) => (
            <CertFlipCard
              key={cert.index}
              cert={cert}
              featured={idx === 0 || idx === 1}
              delay={idx * 60}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
