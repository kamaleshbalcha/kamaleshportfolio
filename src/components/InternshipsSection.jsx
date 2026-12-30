import React from 'react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { INTERNSHIPS_RESUME } from '../data/resumeData';

export default function InternshipsSection() {
  const [featured, ...otherInternships] = INTERNSHIPS_RESUME;

  return (
    <section id="internships" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="kicker">
              <Briefcase size={13} /> INDUSTRY EXPERIENCE
            </span>
            <h2 className="display-h2">
              Internships &amp;{' '}
              <span className="cursive-accent">hands-on cohorts.</span>
            </h2>
          </div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              color: 'var(--text-muted)',
            }}
          >
            {INTERNSHIPS_RESUME.length} Industry Roles &amp; Virtual Cohorts
          </span>
        </div>

        {/* Featured Current Internship */}
        {featured && (
          <article className="glass-card glass-card--interactive intern-featured-card">
            <div className="intern-featured-top">
              <div>
                <span className="status-pill" style={{ marginBottom: '0.65rem' }}>
                  <span className="pulse-dot" />
                  CURRENT ROLE
                </span>
                <h3 className="intern-org-lg">{featured.org}</h3>
                <div className="intern-role-lg">{featured.role}</div>
              </div>

              <span className="exp-period">
                <Calendar
                  size={12}
                  style={{ verticalAlign: '-1px', marginRight: 5 }}
                />
                {featured.period}
              </span>
            </div>

            <ul className="intern-bullets-grid">
              {featured.bullets.map((b) => (
                <li key={b} className="intern-bullet-item">
                  <CheckCircle2
                    size={16}
                    color="var(--accent-primary)"
                    style={{ flexShrink: 0, marginTop: 2 }}
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </article>
        )}

        {/* 2x2 Grid for Completed Internships */}
        <div className="intern-grid-2">
          {otherInternships.map((item, idx) => (
            <article
              key={item.org}
              className="glass-card glass-card--interactive intern-card"
            >
              <div>
                <div className="intern-card-head">
                  <span className="kicker" style={{ fontSize: '0.65rem' }}>
                    0{idx + 2} · INTERNSHIP
                  </span>
                  <span className="exp-period">{item.period}</span>
                </div>

                <h3 className="intern-org">{item.org}</h3>
                <div className="intern-role">{item.role}</div>
              </div>

              <ul className="exp-bullets" style={{ marginTop: 0 }}>
                {item.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
