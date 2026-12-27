import React from 'react';

// The opening picture. Scrolling takes the Mara from noon to night while a balloon crosses it.
const Hero = ({ children }) => (
  <section className="hero">
    <div className="hero-stage">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="noon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3fb0cf" /><stop offset=".8" stopColor="#f8ecd2" /></linearGradient>
          <linearGradient id="sunset" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#59316f" /><stop offset=".72" stopColor="#ff8f4d" /></linearGradient>
          <linearGradient id="late" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#080e2e" /><stop offset=".8" stopColor="#3b4a86" /></linearGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#noon)" />
        <rect className="h-sunset" width="1600" height="900" fill="url(#sunset)" />
        <rect className="h-night" width="1600" height="900" fill="url(#late)" />
        <g className="h-night" fill="#fff">{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(i * 383) % 1600} cy={(i * 197) % 520} r={1.2 + (i % 3) * 0.8} />)}</g>
        <circle className="h-sun" cx="1120" cy="250" r="92" />
        <g className="h-balloon">
          <path d="M0-150c70 0 116 50 116 112C116 26 58 74 30 104H-30C-58 74-116 26-116-38c0-62 46-112 116-112z" fill="#f2663b" />
          <path d="M0-150c30 0 48 50 48 112 0 64-20 112-34 142h-28c-14-30-34-78-34-142 0-62 18-112 48-112z" fill="#ffd27a" />
          <path d="M-24 104l6 32M24 104l-6 32" stroke="#2b1840" strokeWidth="3" /><path d="M-20 136h40v24q-20 10-40 0z" fill="#2b1840" />
        </g>
        <g className="h-far"><path d="M-40 640Q220 520 480 610T980 560 1640 600V1100H-40z" /></g>
        <g className="h-mid"><path d="M-40 710Q380 640 780 700T1640 670V1100H-40z" /></g>
        <g className="h-near">
          <path d="M-40 800Q420 740 860 790T1640 760V1200H-40z" />
          <path d="M1290 780q4-70-40-134l10-5q34 48 38 70 10-32 56-68l8 8q-48 50-48 129zM1130 646q36-44 106-40 18-28 76-20 56-18 88 14 58 0 72 40-56 16-110 6-40 18-90 4-72 14-142-4z" />
          <path transform="translate(190 -36)" d="M520 790l7-62q-26-8-24-34l16-8q18-6 40-2l8-72 12-4 14 12-12 6-4 74q6 14 2 30l4 60h-8l-10-52-22-4-8 56z" />
        </g>
      </svg>
      <div className="hero-text">{children}</div>
    </div>
  </section>
);

export default Hero;
