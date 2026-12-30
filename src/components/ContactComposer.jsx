import React, { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Phone,
  Radio,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { Reveal3D, Tilt3D } from './Tilt3D';

export default function ContactComposer({ onOpenResume, motionEnabled }) {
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
      <section id="contact" className="section-block contact-section-spatial">
        <div className="container">
          <Reveal3D className="section-head-asymmetric">
            <div>
              <span className="kicker">07 · SIGNAL DISPATCH</span>
              <h2 className="display-h2">
                Let&apos;s build{' '}
                <span className="cursive-accent">something remarkable.</span>
              </h2>
            </div>
            <span className="count-pill">Available for 2027 Roles</span>
          </Reveal3D>

          <div className="contact-spatial-grid">
            {/* Left: 3D Gyroscopic Signal Beacon + Direct Channels */}
            <Reveal3D variant="left" className="contact-beacon-col">
              <div className={`signal-beacon-card glass-panel ${motionEnabled ? '' : 'signal-beacon--paused'}`}>
                <div className="signal-orbit-scene" aria-hidden="true">
                  <div className="sig-ring sig-ring--1" />
                  <div className="sig-ring sig-ring--2" />
                  <div className="sig-ring sig-ring--3" />
                  <div className="sig-core">
                    <Radio size={24} />
                  </div>
                </div>

                <div className="signal-caption">
                  <span className="status-pill">
                    <span className="pulse-dot" /> OPEN TO COLLABORATE
                  </span>
                  <p>
                    Reach out for Software Engineer roles, web platforms,
                    ServiceNow, SAP Joule Studio, or cloud opportunities.
                  </p>
                </div>

                <div className="direct-channel-list">
                  <div className="channel-row">
                    <div>
                      <div className="dossier-label">EMAIL</div>
                      <div className="channel-val">{PROFILE.email}</div>
                    </div>
                    <div className="channel-btns">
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

                  <div className="channel-row">
                    <div>
                      <div className="dossier-label">PHONE</div>
                      <div className="channel-val">{PROFILE.phone}</div>
                    </div>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="icon-pill-btn"
                    >
                      <Phone size={13} /> Call
                    </a>
                  </div>

                  <div className="channel-row">
                    <div>
                      <div className="dossier-label">PROFILES · {PROFILE.location.toUpperCase()}</div>
                      <div className="channel-btns" style={{ marginTop: 6 }}>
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
                        <button
                          type="button"
                          onClick={onOpenResume}
                          className="icon-pill-btn"
                        >
                          <FileText size={13} /> Resume
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal3D>

            {/* Right: 3D Tilt Dispatch Console */}
            <Reveal3D variant="right" delay={100}>
              <Tilt3D maxTilt={4} glare={false}>
                <form
                  className="glass-panel dispatch-form"
                  onSubmit={handleComposeSubmit}
                >
                  <div className="dispatch-head">
                    <span className="kicker">DIRECT MESSAGE TERMINAL</span>
                    <h3 className="dispatch-title">Transmit a message</h3>
                  </div>

                  <div className="dispatch-fields">
                    <label className="field-group">
                      <span className="dossier-label">YOUR NAME</span>
                      <input
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="e.g. Ananya Sharma"
                        className="composer-field"
                      />
                    </label>
                    <label className="field-group">
                      <span className="dossier-label">EMAIL ADDRESS</span>
                      <input
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="composer-field"
                      />
                    </label>
                    <label className="field-group">
                      <span className="dossier-label">MESSAGE</span>
                      <textarea
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about the role, project, or collaboration..."
                        className="composer-field"
                        style={{ resize: 'vertical' }}
                      />
                    </label>
                  </div>

                  <div className="dispatch-footer">
                    <button type="submit" className="btn-aurora">
                      <Send size={15} /> Launch Email Client
                    </button>
                    {sentNotice && (
                      <span className="dispatch-notice">
                        Opening your email draft...
                      </span>
                    )}
                  </div>
                </form>
              </Tilt3D>
            </Reveal3D>
          </div>
        </div>
      </section>

      <footer className="footer-spatial">
        <div className="container footer-flex">
          <div className="footer-brand-col">
            <span className="nav-brand-spatial">
              <span className="brand-cube-mark" aria-hidden="true" />
              <span>{PROFILE.fullName}</span>
            </span>
            <span className="footer-copy">
              © 2026 · Spatial Portfolio · React &amp; Vite
            </span>
          </div>

          <div className="footer-links">
            <a href={`mailto:${PROFILE.email}`} className="footer-link">
              Email
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-link"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-link"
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
