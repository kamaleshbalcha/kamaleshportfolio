import React, { useEffect, useState } from 'react';

const HELLO_PATH =
  'M 36 96 C 52 82, 82 38, 80 22 C 79 12, 65 13, 62 28 C 58 54, 56 84, 56 104 C 60 80, 74 62, 92 62 C 108 62, 108 88, 108 98 C 108 106, 122 106, 136 94 C 152 82, 168 72, 168 62 C 168 52, 152 52, 145 64 C 137 78, 143 105, 165 105 C 180 105, 194 90, 204 76 C 218 56, 236 32, 236 21 C 236 12, 223 12, 219 26 C 214 52, 215 105, 236 105 C 248 105, 258 90, 268 76 C 282 56, 300 32, 300 21 C 300 12, 287 12, 283 26 C 278 52, 279 105, 300 105 C 312 105, 324 90, 334 76 C 344 65, 358 60, 366 66 C 350 58, 332 72, 332 90 C 332 105, 352 108, 365 97 C 376 87, 376 67, 365 64 C 361 77, 376 86, 394 74';

/**
 * Pure Sapphire / Cyan / Periwinkle 3D Portal Opening Curtain (zero yellow/orange).
 * Features a rotating CSS 3D wireframe cube framing the glowing "hello" signature.
 */
export default function WelcomeCurtain() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 2350);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`welcome-curtain ${done ? 'welcome-curtain--done' : ''}`}
      onClick={() => setDone(true)}
      aria-hidden={done}
    >
      <div className="curtain-cube-stage" aria-hidden="true">
        <div className="curtain-cube">
          <span className="cube-face cube-face--front" />
          <span className="cube-face cube-face--back" />
          <span className="cube-face cube-face--right" />
          <span className="cube-face cube-face--left" />
          <span className="cube-face cube-face--top" />
          <span className="cube-face cube-face--bottom" />
        </div>
      </div>

      <svg
        viewBox="0 0 430 130"
        className="welcome-hello-svg"
        role="img"
        aria-label="hello"
      >
        <defs>
          <linearGradient id="helloSapphire" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="48%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>

          <linearGradient id="helloIceGloss" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#e0f2fe" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0.92" />
          </linearGradient>

          <filter id="helloSoftGlow" x="-20%" y="-30%" width="140%" height="160%">
            <feGaussianBlur stdDeviation="5.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g transform="rotate(-2 215 65)">
          <path
            d={HELLO_PATH}
            pathLength="1000"
            fill="none"
            stroke="url(#helloSapphire)"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.28"
            filter="url(#helloSoftGlow)"
            className="hello-stroke-anim"
          />
          <path
            d={HELLO_PATH}
            pathLength="1000"
            fill="none"
            stroke="url(#helloSapphire)"
            strokeWidth="9.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="hello-stroke-anim"
          />
          <path
            d={HELLO_PATH}
            pathLength="1000"
            fill="none"
            stroke="url(#helloIceGloss)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(-0.6, -1.6)"
            className="hello-stroke-anim"
          />
        </g>
      </svg>

      <div className="curtain-skip-hint">CLICK ANYWHERE TO ENTER</div>
    </div>
  );
}
