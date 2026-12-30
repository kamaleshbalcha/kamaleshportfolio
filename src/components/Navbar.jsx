import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/resumeData';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'internships', label: 'Internships' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

const CHAPTERS = [{ id: 'hero', label: 'Home' }, ...NAV_LINKS];

export default function Navbar({ onOpenResume }) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('hero');
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.getBoundingClientRect().top <= 180) {
          setActiveId(NAV_LINKS[i].id);
          return;
        }
      }
      setActiveId('hero');
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const jumpTo = (id) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="top-progress" aria-hidden="true">
        <div
          className="top-progress-bar"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header className="floating-nav-wrap">
        <nav className="floating-nav" aria-label="Main navigation">
          <a href="#hero" className="nav-brand">
            <span>Kamalesh Balcha</span>
          </a>

          <ul className="nav-pills">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`nav-pill-link ${
                    activeId === link.id ? 'nav-pill-link--active' : ''
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-right">
            <button
              type="button"
              onClick={onOpenResume}
              className="nav-cta-btn"
            >
              Resume <ArrowUpRight size={14} />
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="icon-pill-btn mobile-menu-btn"
              aria-label="Open menu"
            >
              <Menu size={16} />
            </button>
          </div>
        </nav>
      </header>

      {/* Desktop Right-Edge Chapter Scroll Rail */}
      <aside className="chapter-rail" aria-label="Page sections">
        {CHAPTERS.map((ch) => (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            title={ch.label}
            aria-label={`Jump to ${ch.label}`}
            className={`chapter-dot ${
              activeId === ch.id ? 'chapter-dot--active' : ''
            }`}
          />
        ))}
      </aside>

      <div
        className={`mobile-sheet ${drawerOpen ? 'mobile-sheet--open' : ''}`}
        aria-hidden={!drawerOpen}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span className="nav-brand">
            <span>Kamalesh Balcha</span>
          </span>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="icon-pill-btn"
            style={{ width: 38, height: 38, padding: 0, justifyContent: 'center' }}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {NAV_LINKS.map((link, idx) => (
            <button
              key={link.id}
              type="button"
              onClick={() => jumpTo(link.id)}
              style={{
                textAlign: 'left',
                border: 'none',
                background: 'transparent',
                color: 'var(--text-main)',
                fontFamily: 'var(--font-display)',
                fontSize: '1.75rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'baseline',
                gap: '0.9rem',
                padding: '0.3rem 0',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  color: 'var(--accent-primary)',
                }}
              >
                0{idx + 1}
              </span>
              <span>{link.label}</span>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              onOpenResume();
            }}
            className="btn-aurora"
          >
            View Resume <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </>
  );
}
