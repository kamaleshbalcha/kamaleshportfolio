import React, { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/resumeData';

export default function ContactComposer({ onOpenResume }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleComposeSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${senderName || 'Not provided'}\nEmail: ${
        senderEmail || 'Not provided'
      }\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 3000);
  };

  return (
    <>
      <section id="contact" className="section-block">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">CONNECT & COLLABORATE</span>
              <h2 className="display-h2">
                Let&apos;s build{' '}
                <span className="cursive-accent">something remarkable.</span>
              </h2>
            </div>
          </div>

          <div className="contact-layout">
            <div className="glass-card contact-card">
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.5rem',
                    margin: '0 0 0.6rem',
                  }}
                >
                  Direct Channels
                </h3>
                <p
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.92rem',
                    margin: 0,
                  }}
                >
                  Available for Software Engineer roles, web development projects,
                  ServiceNow administration, and cloud opportunities.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div className="exp-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <div>
                    <div className="gauge-label">EMAIL</div>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                      {PROFILE.email}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.45rem' }}>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="icon-pill-btn"
                    >
                      {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                      {copiedEmail ? 'Copied' : 'Copy'}
                    </button>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="icon-pill-btn"
                    >
                      <Mail size={13} /> Mail
                    </a>
                  </div>
                </div>

                <div className="exp-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <div>
                    <div className="gauge-label">PHONE</div>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                      {PROFILE.phone}
                    </div>
                  </div>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="icon-pill-btn"
                  >
                    <Phone size={13} /> Call
                  </a>
                </div>

                <div className="exp-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <div>
                    <div className="gauge-label">PROFILES & LOCATION</div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                      {PROFILE.location}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="icon-pill-btn"
                    >
                      LinkedIn <ArrowUpRight size={13} />
                    </a>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="icon-pill-btn"
                    >
                      GitHub <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="btn-glass"
                >
                  <FileText size={15} /> Interactive Resume
                </button>
              </div>
            </div>

            <form
              className="glass-card contact-card"
              onSubmit={handleComposeSubmit}
            >
              <div>
                <span className="kicker">QUICK MESSAGE COMPOSER</span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.45rem',
                    margin: '0.4rem 0 0',
                  }}
                >
                  Send a direct email draft
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your Name"
                  className="composer-field"
                />
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="Your Email Address"
                  className="composer-field"
                />
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="composer-field"
                  style={{ resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
                <button type="submit" className="btn-aurora">
                  <Send size={15} /> Launch Email Client
                </button>
                {sentNotice && (
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    Opening your email draft...
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer-bar">
        <div className="container footer-flex">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', flexWrap: 'wrap' }}>
            <span className="nav-brand">
              <span>{PROFILE.fullName}</span>
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
              }}
            >
              © 2026 · Built with React & Vite
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <a href={`mailto:${PROFILE.email}`} className="nav-pill-link">
              Email
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="nav-pill-link"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="nav-pill-link"
            >
              GitHub
            </a>
            <a href="#hero" className="icon-pill-btn">
              Top <ArrowUp size={13} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
