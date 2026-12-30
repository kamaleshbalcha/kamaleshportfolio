import React, { useEffect, useRef } from 'react';

/**
 * Interactive 3D perspective particle & constellation mesh rendered on Canvas.
 * Responds softly to pointer parallax and scroll position. Strictly uses cool
 * electric sky (#38bdf8), cyan (#22d3ee), and periwinkle (#818cf8) hues.
 */
export default function SpatialBackdrop({ motionEnabled = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const palette = ['56, 189, 248', '129, 140, 248', '34, 211, 238', '167, 139, 250'];
    const count = Math.min(64, Math.max(28, Math.floor((width * height) / 24000)));
    const nodes = Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * 1400,
      y: (Math.random() - 0.5) * 900,
      z: Math.random() * 700 + 180,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.2,
      vz: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.9,
      rgb: palette[i % palette.length],
    }));

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollY = window.scrollY;

    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / width - 0.5) * 2;
      pointer.ty = (e.clientY / height - 0.5) * 2;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const fov = 560;
      const rotY = pointer.x * 0.14 + (motionEnabled ? time * 0.00004 : 0);
      const rotX = pointer.y * 0.08 + scrollY * 0.00018;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = nodes.map((n) => {
        if (motionEnabled) {
          n.x += n.vx;
          n.y += n.vy;
          n.z += n.vz;
          if (n.x > 740 || n.x < -740) n.vx *= -1;
          if (n.y > 480 || n.y < -480) n.vy *= -1;
          if (n.z > 900 || n.z < 160) n.vz *= -1;
        }

        const x1 = n.x * cosY - (n.z - 500) * sinY;
        const z1 = n.x * sinY + (n.z - 500) * cosY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = n.y * sinX + z1 * cosX + 560;

        const scale = fov / Math.max(120, z2);
        return {
          sx: cx + x1 * scale,
          sy: cy + y2 * scale,
          z: z2,
          scale,
          r: n.r * scale,
          rgb: n.rgb,
        };
      });

      // Subtle connecting lines between nearby depth nodes
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        if (a.sx < -40 || a.sx > width + 40 || a.sy < -40 || a.sy > height + 40) {
          continue;
        }
        for (let j = i + 1; j < projected.length; j += 1) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const distSq = dx * dx + dy * dy;
          if (distSq < 19000) {
            const alpha = (1 - distSq / 19000) * 0.14;
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Draw glowing nodes
      for (let i = 0; i < projected.length; i += 1) {
        const p = projected[i];
        const alpha = Math.min(0.75, Math.max(0.14, (1 - p.z / 1100) * 0.85));
        ctx.fillStyle = `rgba(${p.rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(0.8, p.r), 0, Math.PI * 2);
        ctx.fill();
      }

      if (motionEnabled) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [motionEnabled]);

  return (
    <div className="spatial-backdrop" aria-hidden="true">
      <div className="spatial-horizon-grid" />
      <div className="spatial-aura spatial-aura--sky" />
      <div className="spatial-aura spatial-aura--indigo" />
      <div className="spatial-aura spatial-aura--cyan" />
      <canvas ref={canvasRef} className="spatial-canvas" />
    </div>
  );
}
