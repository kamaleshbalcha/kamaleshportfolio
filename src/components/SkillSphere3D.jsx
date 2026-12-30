import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Move3d } from 'lucide-react';

/**
 * Interactive 3D Fibonacci sphere of all technical skills.
 * Users can grab and drag the sphere in any direction; clicking any node
 * selects its category in the adjacent panel.
 */
export default function SkillSphere3D({
  categories,
  activeCategory,
  onSelectCategory,
  motionEnabled = true,
}) {
  const stageRef = useRef(null);
  const rotRef = useRef({ x: 0.25, y: 0, vx: 0.0008, vy: 0.0042, dragging: false, lx: 0, ly: 0 });
  const [angles, setAngles] = useState({ x: 0.25, y: 0 });
  const [hovered, setHovered] = useState(null);

  const nodes = useMemo(() => {
    const flat = categories.flatMap((cat) =>
      cat.items.map((item) => ({
        name: item.name,
        tier: item.tier,
        catId: cat.id,
        catTitle: cat.title,
      }))
    );
    const total = flat.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    return flat.map((item, i) => {
      const y = 1 - (i / Math.max(1, total - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      return {
        ...item,
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      };
    });
  }, [categories]);

  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      const st = rotRef.current;
      if (!st.dragging && motionEnabled && !hovered) {
        st.y += st.vy;
        st.x += st.vx;
        st.vy += (0.0038 - st.vy) * 0.02;
        st.vx += (0.0006 - st.vx) * 0.02;
      }
      setAngles({ x: st.x, y: st.y });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [motionEnabled, hovered]);

  const onPointerDown = (e) => {
    if (e.target.closest('button')) return;
    const st = rotRef.current;
    st.dragging = true;
    st.lx = e.clientX;
    st.ly = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    const st = rotRef.current;
    if (!st.dragging) return;
    const dx = e.clientX - st.lx;
    const dy = e.clientY - st.ly;
    st.lx = e.clientX;
    st.ly = e.clientY;
    st.y += dx * 0.008;
    st.x -= dy * 0.008;
    st.vy = dx * 0.0022;
    st.vx = -dy * 0.0022;
  };

  const onPointerUp = () => {
    rotRef.current.dragging = false;
  };

  const radius = 148;
  const cosX = Math.cos(angles.x);
  const sinX = Math.sin(angles.x);
  const cosY = Math.cos(angles.y);
  const sinY = Math.sin(angles.y);

  return (
    <div
      ref={stageRef}
      className="skill-sphere-card"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <div className="skill-sphere-head">
        <span className="core3d-badge">
          <Move3d size={12} /> 3D SKILL SPHERE
        </span>
        <span className="skill-sphere-hint">Drag to rotate · Click node</span>
      </div>

      <div className="skill-sphere-viewport">
        <div className="skill-sphere-ring skill-sphere-ring--1" aria-hidden="true" />
        <div className="skill-sphere-ring skill-sphere-ring--2" aria-hidden="true" />

        {nodes.map((node) => {
          const x1 = node.x * cosY - node.z * sinY;
          const z1 = node.x * sinY + node.z * cosY;
          const y2 = node.y * cosX - z1 * sinX;
          const z2 = node.y * sinX + z1 * cosX;

          const scale = (z2 + 1.9) / 2.9;
          const opacity = Math.min(1, Math.max(0.2, (z2 + 1.35) / 2.25));
          const isMatch = activeCategory === 'all' || activeCategory === node.catId;

          return (
            <button
              key={node.name}
              type="button"
              onMouseEnter={() => setHovered(node.name)}
              onMouseLeave={() => setHovered(null)}
              onClick={() =>
                onSelectCategory(activeCategory === node.catId ? 'all' : node.catId)
              }
              className={`sphere-node ${isMatch ? 'sphere-node--active' : 'sphere-node--dim'} ${
                hovered === node.name ? 'sphere-node--hover' : ''
              }`}
              style={{
                transform: `translate(-50%, -50%) translate3d(${x1 * radius}px, ${
                  y2 * radius * 0.92
                }px, 0) scale(${(0.72 + scale * 0.42).toFixed(3)})`,
                opacity: isMatch ? opacity : opacity * 0.35,
                zIndex: Math.round((z2 + 2) * 10),
              }}
              title={`${node.name} — ${node.catTitle} (${node.tier})`}
            >
              {node.name}
            </button>
          );
        })}
      </div>

      <div className="skill-sphere-footer">
        {hovered ? (
          <span>
            Selected: <strong>{hovered}</strong>
          </span>
        ) : (
          <span>{nodes.length} interconnected capabilities in 3D space</span>
        )}
      </div>
    </div>
  );
}
