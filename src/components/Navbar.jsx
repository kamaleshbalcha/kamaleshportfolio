import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Cpu,
  GraduationCap,
  Home,
  Layers,
  Mail,
  Menu,
  Sparkles,
  User,
  X,
} from 'lucide-react';

const NAV_LINKS = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'internships', label: 'Internships', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: Layers },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function Navbar({ onOpenResume, motionEnabled, onToggleMotion }) {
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
        if (el && el.getBoundingClientRect().top <= 220) {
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
      {/* Razor-thin top scroll progress beam */}
      <div className="top-progress" aria-hidden="true">
        <div
          className="top-progress-bar"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Minimal Top Spatial Command Strip */}
      <header className="top-strip-wrap">
        <div className="top-strip">
          <a href="#hero" className="nav-brand-spatial">
            <span className="brand-cube-mark" aria-hidden="true" />
            <span>Kamalesh Balcha</span>
          </a>

          <div className="top-strip-center">
            <span className="pulse-dot" />
            <span>OPEN TO 2027 SOFTWARE &amp; CLOUD ROLES</span>
          </div>

          <div className="top-strip-actions">
            <button
              type="button"
              onClick={onToggleMotion}
              className={`motion-toggle-btn ${
                motionEnabled ? 'motion-toggle-btn--on' : ''
              }`}
              title="Toggle 3D & ambient animations"
            >
              <Sparkles size={13} />
              <span>{motionEnabled ? '3D Live' : '3D Calm'}</span>
            </button>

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
              aria-label="Open navigation menu"
            >
              <Menu size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Bottom Floating Spatial Dock (Desktop) */}
      <nav className="spatial-dock-wrap" aria-label="Primary spatial navigation">
        <div className="spatial-dock">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`dock-item ${isActive ? 'dock-item--active' : ''}`}
              >
                <Icon size={14} className="dock-item-icon" />
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>
      </nav>

      {/* Mobile Fullscreen Sheet */}
      <div
        className={`mobile-sheet ${drawerOpen ? 'mobile-sheet--open' : ''}`}
        aria-hidden={!drawerOpen}
      >
        <div className="mobile-sheet-head">
          <span className="nav-brand-spatial">
            <span className="brand-cube-mark" aria-hidden="true" />
            <span>Kamalesh Balcha</span>
          </span>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="icon-pill-btn"
            style={{ width: 40, height: 40, padding: 0, justifyContent: 'center' }}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mobile-sheet-links">
          {NAV_LINKS.map((link, idx) => {
            const Icon = link.icon;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => jumpTo(link.id)}
                className={`mobile-nav-btn ${
                  activeId === link.id ? 'mobile-nav-btn--active' : ''
                }`}
              >
                <span className="mobile-nav-idx">0{idx + 1}</span>
                <Icon size={18} />
                <span>{link.label}</span>
              </button>
            );
          })}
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
          <button
            type="button"
            onClick={onToggleMotion}
            className="btn-glass"
          >
            <Sparkles size={14} /> {motionEnabled ? '3D Live' : '3D Calm'}
          </button>
        </div>
      </div>
    </>
  );
}
