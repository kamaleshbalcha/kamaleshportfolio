import React, { useEffect, useRef } from 'react';

/**
 * Enhances the existing portfolio layout with smooth 3D animations without
 * changing its structure, header, or color palette:
 *  - Floating CSS 3D wireframe polyhedra & orbital rings in the background
 *  - Pointer-driven 3D tilt + cool sky/periwinkle glare on interactive cards
 *  - Scroll-triggered 3D depth reveal for sections and cards
 */
export default function Motion3DLayer() {
  const floatRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    // 1. Scroll-triggered 3D depth reveal on section blocks & cards
    const revealTargets = Array.from(
      document.querySelectorAll(
        '.section-block .section-head, .hero-grid > *, .bento-stat-card, .about-split-grid > *, .edu-card, .intern-featured-card, .intern-card, .project-selector-row > *, .studio-shell, .skill-bento-card, .cert-vault-card, .contact-layout > *'
      )
    );

    revealTargets.forEach((el, idx) => {
      el.classList.add('anim3d-reveal');
      el.style.setProperty('--anim3d-delay', `${(idx % 4) * 70}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('anim3d-reveal--in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    revealTargets.forEach((el) => observer.observe(el));

    // 2. Smooth 3D pointer tilt & light sheen on cards (desktop fine pointer)
    const canHover =
      window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const tiltSelector =
      '.glass-card--interactive, .telemetry-card, .about-photo-card, .sandbox-window, .project-select-card';
    const tiltCards = canHover
      ? Array.from(document.querySelectorAll(tiltSelector))
      : [];

    const handlers = [];
    tiltCards.forEach((card) => {
      card.classList.add('anim3d-tilt-card');
      const maxTilt = card.classList.contains('sandbox-window')
        ? 4
        : card.classList.contains('telemetry-card')
        ? 6
        : 8;

      let rafId = 0;

      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
        const rx = (0.5 - py) * maxTilt * 2;
        const ry = (px - 0.5) * maxTilt * 2;

        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          card.classList.add('anim3d-tilt-card--active');
          card.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
          card.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
          card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
        });
      };

      const onLeave = () => {
        cancelAnimationFrame(rafId);
        card.classList.remove('anim3d-tilt-card--active');
        card.style.setProperty('--tilt-rx', '0deg');
        card.style.setProperty('--tilt-ry', '0deg');
      };

      card.addEventListener('pointermove', onMove);
      card.addEventListener('pointerleave', onLeave);
      handlers.push({ card, onMove, onLeave });
    });

    // 3. Subtle mouse parallax for floating background 3D wireframes
    const onWindowMove = (e) => {
      if (!floatRef.current) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      floatRef.current.style.setProperty('--par-x', `${(nx * -18).toFixed(1)}px`);
      floatRef.current.style.setProperty('--par-y', `${(ny * -14).toFixed(1)}px`);
    };
    window.addEventListener('pointermove', onWindowMove, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('pointermove', onWindowMove);
      handlers.forEach(({ card, onMove, onLeave }) => {
        card.removeEventListener('pointermove', onMove);
        card.removeEventListener('pointerleave', onLeave);
      });
    };
  }, []);

  return (
    <div className="ambient-3d-layer" ref={floatRef} aria-hidden="true">
      {/* Top-Right Rotating 3D Wireframe Cube */}
      <div className="float3d-anchor float3d-anchor--cube">
        <div className="wire3d-cube">
          <span className="wire3d-face wire3d-face--f" />
          <span className="wire3d-face wire3d-face--b" />
          <span className="wire3d-face wire3d-face--r" />
          <span className="wire3d-face wire3d-face--l" />
          <span className="wire3d-face wire3d-face--t" />
          <span className="wire3d-face wire3d-face--d" />
        </div>
      </div>

      {/* Mid-Left Spinning 3D Gyroscope Rings */}
      <div className="float3d-anchor float3d-anchor--gyro">
        <div className="wire3d-gyro">
          <span className="wire3d-ring wire3d-ring--1" />
          <span className="wire3d-ring wire3d-ring--2" />
          <span className="wire3d-ring wire3d-ring--3" />
          <span className="wire3d-core" />
        </div>
      </div>

      {/* Lower-Right Floating 3D Diamond Prism */}
      <div className="float3d-anchor float3d-anchor--prism">
        <div className="wire3d-prism">
          <span className="wire3d-ring wire3d-ring--p1" />
          <span className="wire3d-ring wire3d-ring--p2" />
        </div>
      </div>
    </div>
  );
}
