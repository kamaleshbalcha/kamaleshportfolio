import React, { useEffect, useRef, useState } from 'react';
import { Move3d, RotateCcw, Sparkles } from 'lucide-react';

const SHAPES = [
  { id: 'icosahedron', label: 'Geodesic Core' },
  { id: 'torus', label: 'Torus Orbit' },
  { id: 'cube', label: 'Neural Cube' },
];

const BADGE_LABELS = [
  'SAP Joule',
  'ServiceNow',
  'Azure',
  'WordPress',
  'Python',
  'Cisco',
];

function buildIcosahedron() {
  const t = (1 + Math.sqrt(5)) / 2;
  const raw = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ];
  const vertices = raw.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return { x: (x / len) * 1.18, y: (y / len) * 1.18, z: (z / len) * 1.18 };
  });
  const edges = [];
  for (let i = 0; i < vertices.length; i += 1) {
    for (let j = i + 1; j < vertices.length; j += 1) {
      const d = Math.hypot(
        vertices[i].x - vertices[j].x,
        vertices[i].y - vertices[j].y,
        vertices[i].z - vertices[j].z
      );
      if (d < 1.32) edges.push([i, j]);
    }
  }
  return { vertices, edges };
}

function buildTorus() {
  const vertices = [];
  const edges = [];
  const R = 0.92;
  const r = 0.34;
  const segU = 22;
  const segV = 10;
  for (let i = 0; i < segU; i += 1) {
    const u = (i / segU) * Math.PI * 2;
    for (let j = 0; j < segV; j += 1) {
      const v = (j / segV) * Math.PI * 2;
      const x = (R + r * Math.cos(v)) * Math.cos(u);
      const y = (R + r * Math.cos(v)) * Math.sin(u);
      const z = r * Math.sin(v);
      vertices.push({ x, y, z });
      const idx = i * segV + j;
      const nextU = ((i + 1) % segU) * segV + j;
      const nextV = i * segV + ((j + 1) % segV);
      edges.push([idx, nextU]);
      edges.push([idx, nextV]);
    }
  }
  return { vertices, edges };
}

function buildNeuralCube() {
  const vertices = [];
  const edges = [];
  const steps = [-0.72, 0, 0.72];
  for (const x of steps) {
    for (const y of steps) {
      for (const z of steps) {
        vertices.push({ x, y, z });
      }
    }
  }
  for (let i = 0; i < vertices.length; i += 1) {
    for (let j = i + 1; j < vertices.length; j += 1) {
      const d = Math.hypot(
        vertices[i].x - vertices[j].x,
        vertices[i].y - vertices[j].y,
        vertices[i].z - vertices[j].z
      );
      if (d > 0.7 && d < 0.76) edges.push([i, j]);
    }
  }
  // Inner diagonal connectors for neural aesthetic
  const centerIdx = 13;
  for (let i = 0; i < vertices.length; i += 2) {
    if (i !== centerIdx) edges.push([centerIdx, i]);
  }
  return { vertices, edges };
}

const GEOMETRIES = {
  icosahedron: buildIcosahedron(),
  torus: buildTorus(),
  cube: buildNeuralCube(),
};

/**
 * Fully draggable, momentum-spinning 3D artifact rendered on Canvas.
 * Drag to orbit, throw with inertia, double-click to pulse/expand,
 * and switch between 3 distinct geometric structures.
 */
export default function Interactive3DCore({ motionEnabled = true }) {
  const canvasRef = useRef(null);
  const [shape, setShape] = useState('icosahedron');
  const [pulseCount, setPulseCount] = useState(0);
  const stateRef = useRef({
    rotX: 0.42,
    rotY: -0.58,
    velX: 0.0022,
    velY: 0.0068,
    dragging: false,
    lastX: 0,
    lastY: 0,
    explode: 0,
    targetExplode: 0,
    shape: 'icosahedron',
    zoom: 1,
  });

  useEffect(() => {
    stateRef.current.shape = shape;
    stateRef.current.explode = 0.28;
    stateRef.current.targetExplode = 0;
  }, [shape]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = Math.max(260, rect.height);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const project = (pt, rx, ry, w, h, scaleFactor) => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);

      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.x * sinY + pt.z * cosY;
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = pt.y * sinX + z1 * cosX;

      const persp = 4.2 / (4.2 + z2);
      const unit = Math.min(w, h) * 0.285 * scaleFactor;
      return {
        x: w * 0.5 + x1 * unit * persp,
        y: h * 0.5 + y2 * unit * persp,
        z: z2,
        persp,
      };
    };

    const drawRing = (radius, tiltX, tiltZ, rotAngle, color, alpha, w, h, state) => {
      const segs = 72;
      ctx.beginPath();
      for (let i = 0; i <= segs; i += 1) {
        const a = (i / segs) * Math.PI * 2 + rotAngle;
        let x = Math.cos(a) * radius;
        let y = Math.sin(a) * radius * 0.92;
        let z = 0;
        // Local tilt
        const ty = y * Math.cos(tiltX) - z * Math.sin(tiltX);
        const tz = y * Math.sin(tiltX) + z * Math.cos(tiltX);
        y = ty;
        z = tz;
        const tx = x * Math.cos(tiltZ) - y * Math.sin(tiltZ);
        const ty2 = x * Math.sin(tiltZ) + y * Math.cos(tiltZ);
        const p = project({ x: tx, y: ty2, z }, state.rotX * 0.75, state.rotY * 0.75, w, h, state.zoom);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = `rgba(${color}, ${alpha})`;
      ctx.lineWidth = 1.15;
      ctx.stroke();
    };

    const loop = (t) => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = Math.max(260, rect.height);
      const st = stateRef.current;

      ctx.clearRect(0, 0, w, h);

      if (!st.dragging) {
        if (motionEnabled) {
          st.rotY += st.velY;
          st.rotX += st.velX;
          // Gently relax toward base cruise speed
          st.velY += (0.0058 - st.velY) * 0.018;
          st.velX += (0.0018 - st.velX) * 0.018;
        }
      }

      st.explode += (st.targetExplode - st.explode) * 0.08;
      const expand = 1 + st.explode;

      // Soft radial core glow (cool sky + periwinkle only)
      const grad = ctx.createRadialGradient(
        w * 0.5,
        h * 0.5,
        8,
        w * 0.5,
        h * 0.5,
        Math.min(w, h) * 0.44
      );
      grad.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
      grad.addColorStop(0.45, 'rgba(129, 140, 248, 0.11)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Outer gyroscopic rings
      const timeSec = motionEnabled ? t * 0.0005 : 0;
      drawRing(1.56 * expand, 1.15, 0.25, timeSec, '56, 189, 248', 0.34, w, h, st);
      drawRing(1.42 * expand, 0.72, -0.8, -timeSec * 1.25, '129, 140, 248', 0.3, w, h, st);
      drawRing(1.7 * expand, -0.45, 1.1, timeSec * 0.65, '34, 211, 238', 0.2, w, h, st);

      // Primary 3D geometry
      const geom = GEOMETRIES[st.shape] || GEOMETRIES.icosahedron;
      const projVerts = geom.vertices.map((v) =>
        project(
          { x: v.x * expand, y: v.y * expand, z: v.z * expand },
          st.rotX,
          st.rotY,
          w,
          h,
          st.zoom
        )
      );

      // Sort edges back-to-front by average depth
      const sortedEdges = geom.edges
        .map(([a, b]) => ({
          a: projVerts[a],
          b: projVerts[b],
          depth: (projVerts[a].z + projVerts[b].z) * 0.5,
        }))
        .sort((e1, e2) => e2.depth - e1.depth);

      for (const edge of sortedEdges) {
        const front = Math.min(1, Math.max(0.14, (1.5 - edge.depth) * 0.42));
        const gradLine = ctx.createLinearGradient(edge.a.x, edge.a.y, edge.b.x, edge.b.y);
        gradLine.addColorStop(0, `rgba(56, 189, 248, ${(front * 0.92).toFixed(3)})`);
        gradLine.addColorStop(1, `rgba(129, 140, 248, ${(front * 0.85).toFixed(3)})`);
        ctx.strokeStyle = gradLine;
        ctx.lineWidth = st.shape === 'torus' ? 1.0 : 1.55 * front + 0.5;
        ctx.beginPath();
        ctx.moveTo(edge.a.x, edge.a.y);
        ctx.lineTo(edge.b.x, edge.b.y);
        ctx.stroke();
      }

      // Draw glowing vertex nodes
      const showAllNodes = st.shape !== 'torus';
      for (let i = 0; i < projVerts.length; i += showAllNodes ? 1 : 3) {
        const v = projVerts[i];
        const alpha = Math.min(1, Math.max(0.25, (1.6 - v.z) * 0.55));
        const rad = Math.max(1.8, (st.shape === 'cube' ? 3.2 : 3.8) * v.persp);
        ctx.fillStyle = `rgba(34, 211, 238, ${(alpha * 0.35).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(v.x, v.y, rad * 2.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(240, 249, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(v.x, v.y, rad * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw orbiting skill satellite labels
      for (let i = 0; i < BADGE_LABELS.length; i += 1) {
        const ang = (i / BADGE_LABELS.length) * Math.PI * 2 + timeSec * 0.55;
        const sat = {
          x: Math.cos(ang) * 1.68 * expand,
          y: Math.sin(ang * 2) * 0.45 * expand,
          z: Math.sin(ang) * 1.68 * expand,
        };
        const p = project(sat, st.rotX * 0.5, st.rotY * 0.5, w, h, st.zoom);
        const alpha = Math.min(0.95, Math.max(0.28, (2.2 - p.z) * 0.42));

        ctx.fillStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.2 * p.persp, 0, Math.PI * 2);
        ctx.fill();

        if (alpha > 0.4) {
          ctx.font = `600 ${Math.round(10.5 * Math.min(1.15, Math.max(0.85, p.persp)))}px "JetBrains Mono", monospace`;
          ctx.fillStyle = `rgba(224, 242, 254, ${(alpha * 0.92).toFixed(3)})`;
          ctx.fillText(BADGE_LABELS[i], p.x + 8, p.y + 3);
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [motionEnabled]);

  const onPointerDown = (e) => {
    const st = stateRef.current;
    st.dragging = true;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    const st = stateRef.current;
    if (!st.dragging) return;
    const dx = e.clientX - st.lastX;
    const dy = e.clientY - st.lastY;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    st.rotY += dx * 0.009;
    st.rotX += dy * 0.009;
    st.velY = dx * 0.0032;
    st.velX = dy * 0.0032;
  };

  const onPointerUp = () => {
    stateRef.current.dragging = false;
  };

  const triggerPulse = () => {
    stateRef.current.explode = 0.4;
    stateRef.current.velY += 0.035;
    setPulseCount((c) => c + 1);
  };

  const resetCore = () => {
    const st = stateRef.current;
    st.rotX = 0.42;
    st.rotY = -0.58;
    st.velX = 0.0022;
    st.velY = 0.0068;
    st.explode = 0.22;
    st.zoom = 1;
  };

  return (
    <div className="core3d-stage" aria-label="Interactive 3D Geometric Structure">
      <div className="core3d-hud-top">
        <span className="core3d-badge">
          <Move3d size={13} /> DRAG &amp; SPIN 3D
        </span>
        <div className="core3d-actions">
          <button
            type="button"
            className="core3d-mini-btn"
            onClick={triggerPulse}
            title="Pulse 3D rings"
          >
            <Sparkles size={12} /> Pulse{pulseCount > 0 ? ` ×${pulseCount}` : ''}
          </button>
          <button
            type="button"
            className="core3d-mini-btn"
            onClick={resetCore}
            title="Reset angle"
            aria-label="Reset 3D orientation"
          >
            <RotateCcw size={12} />
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="core3d-canvas"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={triggerPulse}
      />

      <div className="core3d-switcher" role="tablist" aria-label="3D structure shape">
        {SHAPES.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={shape === s.id}
            onClick={() => setShape(s.id)}
            className={`core3d-switch-btn ${
              shape === s.id ? 'core3d-switch-btn--active' : ''
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
