import React from 'react';
import { ArrowUpRight, Award, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/resumeData';

export default function CertificationsVault() {
  return (
    <section id="certifications" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="kicker">CREDENTIAL VAULT</span>
            <h2 className="display-h2">
              Verified certifications{' '}
              <span className="cursive-accent">&amp; badges.</span>
            </h2>
          </div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              color: 'var(--text-muted)',
            }}
          >
            {CERTIFICATIONS.length} Verified Credentials
          </span>
        </div>

        <div className="certs-grid">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.index}
              className="glass-card glass-card--interactive cert-vault-card"
            >
              <div>
                <div className="cert-vault-top">
                  <span className="kicker" style={{ fontSize: '0.66rem' }}>
                    <Award size={15} />
                  </span>
                  <span className="soft-chip" style={{ fontSize: '0.65rem' }}>
                    {cert.date}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.15rem',
                    margin: '0.85rem 0 0.45rem',
                    lineHeight: 1.25,
                  }}
                >
                  {cert.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.84rem',
                    color: 'var(--text-muted)',
                    margin: 0,
                  }}
                >
                  {cert.subtitle}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '0.85rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <ShieldCheck size={14} /> {cert.status}
                </span>

                <a
                  href={cert.certificateUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="nav-pill-link"
                  style={{
                    padding: '0.32rem 0.7rem',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.74rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                  }}
                >
                  View Certificate <ArrowUpRight size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
