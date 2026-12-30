import React, { useRef, useState } from 'react';
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
} from 'lucide-react';
import { INTERNSHIPS_RESUME } from '../data/resumeData';
import { Reveal3D } from './Tilt3D';

/**
 * Interactive 3D Coverflow Deck for Internships & Virtual Cohorts.
 * Supports drag/swipe, clicking neighboring angled cards, arrow controls,
 * and a quick-jump index strip underneath.
 */
export default function InternshipsSection() {
  const [active, setActive] = useState(0);
  const dragStartRef = useRef(null);
  const total = INTERNSHIPS_RESUME.length;

  const goPrev = () => setActive((i) => (i - 1 + total) % total);
  const goNext = () => setActive((i) => (i + 1) % total);

  const onPointerDown = (e) => {
    dragStartRef.current = e.clientX;
  };

  const onPointerUp = (e) => {
    if (dragStartRef.current === null) return;
    const dx = e.clientX - dragStartRef.current;
    dragStartRef.current = null;
    if (dx > 55) goPrev();
    else if (dx < -55) goNext();
  };

  const getOffset = (idx) => {
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section id="internships" className="section-block">
      <div className="container">
        <Reveal3D className="section-head-asymmetric">
          <div>
            <span className="kicker">
              <Briefcase size={13} /> 03 · INDUSTRY EXPERIENCE
            </span>
            <h2 className="display-h2">
              Internships &amp;{' '}
              <span className="cursive-accent">hands-on cohorts.</span>
            </h2>
          </div>

          <div className="deck-controls">
            <span className="core3d-badge">
              <MoveHorizontal size={12} /> DRAG DECK
            </span>
            <button
              type="button"
              onClick={goPrev}
              className="deck-arrow-btn"
              aria-label="Previous internship"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="deck-arrow-btn"
              aria-label="Next internship"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </Reveal3D>

        {/* 3D Coverflow Stage */}
        <div
          className="coverflow-stage"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            dragStartRef.current = null;
          }}
        >
          {INTERNSHIPS_RESUME.map((item, idx) => {
            const offset = getOffset(idx);
            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const visible = abs <= 2;

            const tx = offset * 245;
            const tz = isCenter ? 60 : -110 - abs * 75;
            const ry = offset * -26;
            const scale = isCenter ? 1 : abs === 1 ? 0.86 : 0.72;
            const opacity = !visible ? 0 : isCenter ? 1 : abs === 1 ? 0.65 : 0.28;

            return (
              <article
                key={item.org}
                onClick={() => !isCenter && setActive(idx)}
                className={`coverflow-card glass-panel ${
                  isCenter ? 'coverflow-card--active' : ''
                }`}
                style={{
                  transform: `translate(-50%, -50%) translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${scale})`,
                  opacity,
                  zIndex: 10 - abs,
                  pointerEvents: visible ? 'auto' : 'none',
                }}
              >
                <div className="coverflow-card-top">
                  {idx === 0 ? (
                    <span className="status-pill">
                      <span className="pulse-dot" /> CURRENT ROLE
                    </span>
                  ) : (
                    <span className="kicker" style={{ fontSize: '0.64rem' }}>
                      0{idx + 1} · COHORT
                    </span>
                  )}

                  <span className="exp-period">
                    <Calendar
                      size={11}
                      style={{ verticalAlign: '-1px', marginRight: 5 }}
                    />
                    {item.period}
                  </span>
                </div>

                <div>
                  <h3 className="coverflow-org">{item.org}</h3>
                  <div className="coverflow-role">{item.role}</div>
                </div>

                <ul className="coverflow-bullets">
                  {item.bullets.map((b) => (
                    <li key={b}>
                      <CheckCircle2
                        size={15}
                        color="var(--accent-primary)"
                        style={{ flexShrink: 0, marginTop: 3 }}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {!isCenter && (
                  <div className="coverflow-click-hint">Click to bring forward</div>
                )}
              </article>
            );
          })}
        </div>

        {/* Interactive Timeline Index Strip */}
        <div className="intern-index-strip" role="tablist" aria-label="Select internship">
          {INTERNSHIPS_RESUME.map((item, idx) => (
            <button
              key={item.org}
              type="button"
              role="tab"
              aria-selected={idx === active}
              onClick={() => setActive(idx)}
              className={`intern-index-btn ${
                idx === active ? 'intern-index-btn--active' : ''
              }`}
            >
              <span className="intern-index-num">0{idx + 1}</span>
              <span className="intern-index-name">{item.org}</span>
              <span className="intern-index-period">{item.period}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
