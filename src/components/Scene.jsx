import React, { useId } from 'react';

// Every picture on the site is drawn here in layers. Each layer slides at its own
// speed as the picture moves through the window (see useParallax).
const LIGHT = {
  day: { sky: ['#5fc0d8', '#f6ead0'], sun: '#fff3c4', far: '#7fb3ab', mid: '#3f8a7a', near: '#0d4a4a', water: '#2f9fb3', sand: '#f3d9a4', glow: '#ffffff', bird: '#f7a3b5' },
  dusk: { sky: ['#5b3b78', '#ff9a56'], sun: '#ffd27a', far: '#b0587a', mid: '#743a68', near: '#2b1840', water: '#c96a72', sand: '#d98c5f', glow: '#ffe0a0', bird: '#ffe3e3' },
  night: { sky: ['#0b1238', '#33508c'], sun: '#f2efdc', far: '#2a4076', mid: '#1b2c5a', near: '#0a1230', water: '#24508a', sand: '#5a6a94', glow: '#ffe9a8', bird: '#f7a3b5' },
};
const Layer = ({ by, children }) => <g style={{ transform: `translateY(calc(var(--p, 0) * ${by}px))` }}>{children}</g>;

const Acacia = ({ x, y, s = 1, fill }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <path d="M-5 0Q-2-40-26-74l5-3Q-3-52 0-40 5-56 30-76l4 4Q8-44 7 0z" />
    <path d="M-92-74q20-24 58-22 10-16 42-12 30-10 48 8 32 0 40 22-30 9-60 4-22 10-50 2-40 8-78-2z" />
  </g>
);
const Palm = ({ x, y, s = 1, fill, flip = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * flip} ${s})`} fill={fill}>
    <path d="M-7 0Q-6-90 32-164l8 3Q8-86 9 0z" />
    <path d="M36-164q-44-34-92 6 48-14 92-6zM36-164q-28-52-84-46 54 10 84 46zM36-164q2-56 56-68-36 28-56 68zM36-164q42-36 92 0-50-8-92 0zM36-164q46-2 66 48-30-34-66-48zM36-164q-40 0-58 46 26-34 58-46z" />
  </g>
);
const Tent = ({ x, y, s = 1, fill, glow }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-74 0L0-78 74 0z" fill={fill} /><path d="M-22 0L0-60 22 0z" fill={glow} /></g>
);
const Birds = ({ fill }) => (
  <g fill="none" stroke={fill} strokeWidth="4" strokeLinecap="round"><path d="M500 118q12-12 22 0 10-12 22 0M560 150q9-9 17 0 8-9 17 0M470 166q8-8 15 0 7-8 15 0" /></g>
);
const Door = ({ x, y, fill }) => <path d={`M${x} ${y}v-52q18-26 36 0v52z`} fill={fill} />;

const draw = {
  savanna: (c) => (<>
    <Layer by={-26}><path d="M-20 346Q130 288 300 332T620 306 820 330V620H-20z" fill={c.far} /></Layer>
    <Layer by={-52}><path d="M-20 392Q200 352 420 388T820 372V640H-20z" fill={c.mid} /><Acacia x={640} y={392} s={0.72} fill={c.near} /><Birds fill={c.near} /></Layer>
    <Layer by={-92}><path d="M-20 452Q240 418 470 446T820 430V680H-20z" fill={c.near} /><Acacia x={190} y={462} s={1.55} fill={c.near} /><Tent x={510} y={452} fill={c.mid} glow={c.glow} /></Layer>
  </>),
  kili: (c) => (<>
    <Layer by={-16}><path d="M-20 384Q150 346 288 216 340 176 420 180 494 178 540 220 660 340 820 378V620H-20z" fill={c.far} /><path d="M288 216Q340 176 420 180 494 178 540 220L512 226 486 212 458 236 424 210 392 238 358 212 330 232z" fill="#fff" /></Layer>
    <Layer by={-52}><path d="M-20 398Q200 376 420 394T820 384V640H-20z" fill={c.mid} /><Acacia x={150} y={404} s={0.7} fill={c.near} /><Birds fill={c.near} /></Layer>
    <Layer by={-92}><path d="M-20 456Q260 430 480 450T820 440V680H-20z" fill={c.near} /><Acacia x={650} y={466} s={1.4} fill={c.near} /></Layer>
  </>),
  mountain: (c) => (<>
    <Layer by={-16}><path d="M-20 392L170 300 300 238 352 176 384 206 412 152 452 212 498 192 560 268 700 320 820 372V620H-20z" fill={c.far} /><path d="M352 176L384 206 412 152 452 212 436 236 414 214 394 242 370 214 334 226z" fill="#fff" /></Layer>
    <Layer by={-50}><path d="M-20 420Q180 346 380 396T820 372V640H-20z" fill={c.mid} /></Layer>
    <Layer by={-90}><path d="M-20 470Q260 416 520 456T820 432V680H-20z" fill={c.near} /><path d="M452 454v-60l62-44 62 44v60z" fill={c.sand} /><path d="M438 402l76-60 76 60-12 10-64-48-64 48z" fill={c.near} /><path d="M494 454v-34h30v34zM546 412h18v18h-18z" fill={c.near} />{[70, 118, 174, 668, 726].map((x, i) => <path key={x} d={`M${x} ${336 + i * 5}l34 128h-68z`} fill={c.near} />)}</Layer>
  </>),
  hills: (c) => (<>
    <Layer by={-16}><path d="M-20 380Q60 270 150 306T330 262 500 300 660 246 820 330V620H-20z" fill={c.far} /></Layer>
    <Layer by={-50}><path d="M-20 420Q180 366 380 402T820 380V640H-20z" fill={c.mid} /></Layer>
    <Layer by={-90}><path d="M-20 474Q260 424 520 460T820 440V680H-20z" fill={c.near} /><path d="M452 460v-60l62-44 62 44v60z" fill={c.sand} /><path d="M438 408l76-60 76 60-12 10-64-48-64 48z" fill={c.near} /><path d="M494 460v-34h30v34zM546 418h18v18h-18z" fill={c.near} /><path d="M170 480q8-70-14-110l14-4q8 20 12 44 8-26 28-46l10 8q-34 46-30 108z" fill={c.near} /><path d="M70 372q-18-46 36-60 10-50 74-42 50-26 86 16 52 4 44 50 4 40-50 40-40 22-84 4-88 26-106-8z" fill="#9a6bc9" /></Layer>
  </>),
  beach: (c) => (<>
    <Layer by={-14}><path d="M-20 318H820V620H-20z" fill={c.water} /><path d="M330 340h140M290 362h220M350 384h110" stroke={c.sun} strokeWidth="5" strokeLinecap="round" opacity=".7" /></Layer>
    <Layer by={-38}><path d="M536 352q60 24 118 0l-14 24h-88z" fill={c.near} /><path d="M592 350V232q-68 44-62 104 32 6 62 14z" fill={c.glow} /></Layer>
    <Layer by={-70}><path d="M-20 440Q200 384 430 426T820 408V680H-20z" fill={c.sand} /></Layer>
    <Layer by={-104}><path d="M-20 520Q120 460 300 500T560 640H-20z" fill={c.near} /><Palm x={96} y={510} s={1.5} fill={c.near} /><Palm x={214} y={520} s={1.05} fill={c.near} flip={-1} /></Layer>
  </>),
  lake: (c) => (<>
    <Layer by={-16}><path d="M-20 316Q120 250 260 300T520 270 820 306V620H-20z" fill={c.far} /></Layer>
    <Layer by={-34}><path d="M-20 340H820V640H-20z" fill={c.water} /><path d="M120 372h180M420 396h220M200 420h120" stroke={c.glow} strokeWidth="4" strokeLinecap="round" opacity=".55" /></Layer>
    <Layer by={-60}><g fill="none" stroke={c.bird} strokeWidth="6" strokeLinecap="round">{[470, 520, 562, 618, 660].map((x, i) => <path key={x} d={`M${x} ${436 + (i % 2) * 14}v-34q22-16 26-4t-14 6M${x + 26} ${400 + (i % 2) * 14}q16-18 2-30`} />)}</g></Layer>
    <Layer by={-96}><path d="M-20 474Q200 430 420 470T820 500V680H-20z" fill={c.near} /><Acacia x={150} y={474} s={1.7} fill={c.near} /></Layer>
  </>),
  oldtown: (c) => (<>
    <Layer by={-18}><path d="M-20 330H820V620H-20z" fill={c.water} /><path d="M110 352q50 20 100 0l-12 20h-76z" fill={c.near} /><path d="M158 350V252q-56 38-52 86 26 6 52 12z" fill={c.glow} /></Layer>
    <Layer by={-50}><path d="M300 470V268h96v-34h84v52h92v-74h110v258z" fill={c.sand} /><path d="M636 212v-66q18-24 36 0v66z" fill={c.sand} /><path d="M648 146q6-20 12 0" fill={c.near} /><Door x={328} y={360} fill={c.mid} /><Door x={420} y={330} fill={c.mid} /><Door x={500} y={372} fill={c.mid} /><Door x={600} y={318} fill={c.mid} /></Layer>
    <Layer by={-94}><path d="M-20 660V430h150v-40h170v60h210v-34h170v44h140v200z" fill={c.near} /><Door x={40} y={510} fill={c.glow} /><Door x={196} y={480} fill={c.sand} /><Door x={560} y={500} fill={c.glow} /><Palm x={420} y={460} s={1.1} fill={c.near} /></Layer>
  </>),
  city: (c) => (<>
    <Layer by={-18}><path d="M-20 620V330h70v-60h64v40h50v-96h60v120h54v-70h70v56h60v-104h52v90h70v-46h64v80h60v-60h66v340z" fill={c.far} /></Layer>
    <Layer by={-50}><path d="M150 640V210h20q32-34 64 0h16v430zM330 640V262h84v378zM520 640V176l36-26 36 26v464zM640 640V300h76v340z" fill={c.mid} /><g fill={c.glow}>{Array.from({ length: 44 }, (_, i) => { const [x, y] = [[164, 240], [344, 286], [532, 200], [652, 322]][i % 4]; const n = Math.floor(i / 4); return <path key={i} d={`M${x + (n % 3) * 24} ${y + Math.floor(n / 3) * 34 + (n % 2) * 8}h12v14h-12z`} />; })}</g></Layer>
    <Layer by={-94}><path d="M-20 660V480q100-40 210-14t240-10 210 6 180-14v212z" fill={c.near} /><Acacia x={690} y={470} s={1.2} fill={c.near} /></Layer>
  </>),
  desert: (c) => (<>
    <Layer by={-18}><path d="M-20 362L90 330 130 238H250l34 96 120 26 60-140h96l44 118L820 350V620H-20z" fill={c.far} /></Layer>
    <Layer by={-50}><path d="M-20 410Q220 370 430 402T820 384V640H-20z" fill={c.mid} /><Birds fill={c.near} /></Layer>
    <Layer by={-92}><path d="M-20 470Q200 432 440 462T820 446V680H-20z" fill={c.near} /><Palm x={620} y={466} s={1.25} fill={c.near} /><Palm x={706} y={470} s={0.95} fill={c.near} flip={-1} /><Tent x={250} y={458} s={1.15} fill={c.mid} glow={c.glow} /></Layer>
  </>),
};

const Scene = ({ scene, light = 'day', label }) => {
  const id = useId().replace(/:/g, '');
  const c = LIGHT[light];
  return (
    <svg className="scene" data-scene viewBox="0 0 800 540" preserveAspectRatio="xMidYMid slice" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.sky[0]} /><stop offset=".75" stopColor={c.sky[1]} /></linearGradient></defs>
      <rect y="-60" width="800" height="700" fill={`url(#${id})`} />
      {light === 'night' && <g fill="#fff">{[[90, 60], [180, 120], [260, 40], [350, 100], [470, 50], [560, 110], [690, 60], [740, 150], [130, 190], [620, 200]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.5" />)}</g>}
      <Layer by={46}><circle cx={light === 'dusk' ? 400 : 590} cy={light === 'dusk' ? 262 : 130} r={light === 'dusk' ? 74 : 46} fill={c.sun} /></Layer>
      {draw[scene](c)}
    </svg>
  );
};

export default Scene;
