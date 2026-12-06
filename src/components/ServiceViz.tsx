import React, { useEffect, useRef, useState } from 'react';

/**
 * A small looping diagram per division, modelled on the card visualisations at
 * abdullahfaisal.com: elements carry pathLength="1" and draw their own
 * outline, fill faintly, then clear, on one 6s loop with staggered delays.
 *
 * Each diagram is specific to its discipline rather than decorative — a paid
 * search result being clicked, items landing in a basket, CMYK marks drifting
 * into register, a wireframe resolving into a render. Keyframes live in
 * index.css; the only job here is the geometry and the stagger.
 *
 * Animations run only while the card is on screen (`is-live`).
 */

const CHROME = 'var(--line-strong)';
const GOLD = 'var(--gold)';
const INK = 'var(--muted)';

/** `vt-a-draw` element with its place in the stagger. */
const d = (ms: number) => ({ className: 'vt-a-draw', style: { animationDelay: `${ms}ms` } });

const Cursor: React.FC<{ className: string }> = ({ className }) => (
  <path
    className={className}
    d="M0 0 L0 11 L3 8.5 L5 12.5 L7 11.5 L5 7.6 L8.6 7.4 Z"
    fill="var(--ink)"
    stroke="var(--paper)"
    strokeWidth="0.6"
  />
);

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 240 120" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    {children}
  </svg>
);

/* 1 — Paid search: a sponsored result is clicked, conversions climb. */
const PaidMedia = () => (
  <Frame>
    <rect x="14" y="10" width="146" height="100" rx="6" fill="none" stroke={CHROME} />
    <rect x="24" y="20" width="126" height="12" rx="6" fill="none" stroke={CHROME} />
    <circle cx="33" cy="26" r="2.5" fill="none" stroke={INK} />
    <rect {...d(0)} x="24" y="40" width="26" height="9" rx="2" fill={GOLD} stroke={GOLD} pathLength={1} />
    <rect {...d(220)} x="54" y="40" width="70" height="9" rx="2" fill={INK} stroke={INK} pathLength={1} />
    <rect {...d(420)} x="24" y="54" width="118" height="6" rx="2" fill={INK} stroke={INK} pathLength={1} />
    <rect className="vt-a-draw vt-a-press" style={{ animationDelay: '600ms' }} x="24" y="68" width="62" height="14" rx="7" fill={GOLD} stroke={GOLD} pathLength={1} />
    <rect {...d(900)} x="24" y="90" width="92" height="6" rx="2" fill={INK} stroke={INK} pathLength={1} />
    {[0, 1, 2, 3].map((i) => (
      <rect
        key={i}
        className="vt-a-grow"
        style={{ animationDelay: `${600 + i * 260}ms` }}
        x={176 + i * 14}
        y={40 + (3 - i) * 12}
        width="8"
        height={28 + i * 12}
        rx="1.5"
        fill={i === 3 ? GOLD : INK}
        opacity={i === 3 ? 1 : 0.45}
      />
    ))}
    <line x1="170" y1="100" x2="226" y2="100" stroke={CHROME} />
    <Cursor className="vt-a-cursor" />
  </Frame>
);

/* 2 — One build, two surfaces: desktop reflows to handset. */
const WebMobile = () => (
  <Frame>
    <rect x="12" y="14" width="140" height="92" rx="6" fill="none" stroke={CHROME} />
    <line x1="12" y1="30" x2="152" y2="30" stroke={CHROME} />
    <circle cx="22" cy="22" r="2" fill={CHROME} />
    <circle cx="30" cy="22" r="2" fill={CHROME} />
    <rect {...d(0)} x="22" y="40" width="54" height="8" rx="2" fill={GOLD} stroke={GOLD} pathLength={1} />
    <rect {...d(260)} x="22" y="54" width="120" height="18" rx="3" fill={INK} stroke={INK} pathLength={1} />
    <rect {...d(520)} x="22" y="78" width="40" height="18" rx="3" fill={INK} stroke={INK} pathLength={1} />
    <rect {...d(700)} x="68" y="78" width="40" height="18" rx="3" fill={INK} stroke={INK} pathLength={1} />
    <rect {...d(880)} x="114" y="78" width="28" height="18" rx="3" fill={INK} stroke={INK} pathLength={1} />
    <rect x="178" y="18" width="46" height="84" rx="8" fill="none" stroke={CHROME} />
    <line x1="194" y1="24" x2="208" y2="24" stroke={CHROME} strokeWidth="1.5" />
    <rect {...d(1100)} x="186" y="36" width="30" height="7" rx="2" fill={GOLD} stroke={GOLD} pathLength={1} />
    <rect {...d(1300)} x="186" y="48" width="30" height="16" rx="2" fill={INK} stroke={INK} pathLength={1} />
    <rect {...d(1500)} x="186" y="68" width="30" height="16" rx="2" fill={INK} stroke={INK} pathLength={1} />
  </Frame>
);

/* 3 — Catalogue to basket. */
const Ecommerce = () => (
  <Frame>
    <rect x="14" y="14" width="150" height="92" rx="6" fill="none" stroke={CHROME} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect
        key={i}
        {...d(i * 180)}
        x={26 + (i % 3) * 46}
        y={26 + Math.floor(i / 3) * 40}
        width="36"
        height="30"
        rx="3"
        fill={INK}
        stroke={INK}
        pathLength={1}
      />
    ))}
    <g className="vt-a-toss" style={{ transformOrigin: '44px 44px' }}>
      <rect x="30" y="30" width="28" height="24" rx="3" fill={GOLD} opacity="0.9" />
    </g>
    <path
      d="M184 40 h30 l-4 26 h-22 z"
      fill="none"
      stroke={CHROME}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M190 40 v-6 a9 9 0 0 1 18 0 v6" fill="none" stroke={CHROME} strokeWidth="1.5" />
    <circle className="vt-a-blink" cx="214" cy="38" r="7" fill={GOLD} />
    <circle cx="192" cy="74" r="3" fill={CHROME} />
    <circle cx="206" cy="74" r="3" fill={CHROME} />
    <Cursor className="vt-a-cursor-shop" />
  </Frame>
);

/* 4 — A mark built on its own construction grid. */
const BrandIdentity = () => (
  <Frame>
    {[0, 1, 2, 3].map((i) => (
      <line key={`v${i}`} x1={70 + i * 24} y1="14" x2={70 + i * 24} y2="104" stroke={CHROME} strokeDasharray="2 4" />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <line key={`h${i}`} x1="60" y1={26 + i * 24} x2="178" y2={26 + i * 24} stroke={CHROME} strokeDasharray="2 4" />
    ))}
    <circle {...d(0)} cx="118" cy="58" r="30" fill="none" stroke={CHROME} pathLength={1} />
    <path
      {...d(400)}
      d="M118 32 l8.5 17.5 19 2.8 -13.8 13.6 3.3 19.3 -17-9 -17 9 3.3-19.3 -13.8-13.6 19-2.8 z"
      fill={GOLD}
      stroke={GOLD}
      pathLength={1}
    />
    {[0, 1, 2, 3].map((i) => (
      <rect
        key={i}
        {...d(900 + i * 160)}
        x={28 + i * 0}
        y={24 + i * 20}
        width="18"
        height="14"
        rx="2"
        fill={i === 1 ? GOLD : INK}
        stroke={i === 1 ? GOLD : INK}
        pathLength={1}
      />
    ))}
    <rect {...d(1500)} x="92" y="96" width="52" height="7" rx="2" fill={INK} stroke={INK} pathLength={1} />
  </Frame>
);

/* 5 — Edit timeline: playhead sweeps the cut. */
const DesignVideo = () => (
  <Frame>
    <rect x="14" y="12" width="150" height="48" rx="4" fill="none" stroke={CHROME} />
    <path {...d(0)} d="M78 26 l22 12 -22 12 z" fill={GOLD} stroke={GOLD} pathLength={1} />
    <line x1="14" y1="72" x2="226" y2="72" stroke={CHROME} />
    <line x1="14" y1="90" x2="226" y2="90" stroke={CHROME} />
    {[
      { x: 18, w: 46, y: 76, delay: 0 },
      { x: 68, w: 34, y: 76, delay: 220 },
      { x: 106, w: 58, y: 76, delay: 440 },
      { x: 168, w: 54, y: 76, delay: 660 },
      { x: 24, w: 70, y: 94, delay: 880 },
      { x: 100, w: 96, y: 94, delay: 1060 }
    ].map((c, i) => (
      <rect key={i} {...d(c.delay)} x={c.x} y={c.y} width={c.w} height="12" rx="2" fill={i % 3 === 2 ? GOLD : INK} stroke={i % 3 === 2 ? GOLD : INK} pathLength={1} />
    ))}
    {[40, 96, 150].map((x, i) => (
      <rect key={i} className="vt-a-blink" style={{ animationDelay: `${i * 400}ms` }} x={x} y={64} width="5" height="5" fill={GOLD} transform={`rotate(45 ${x + 2.5} 66.5)`} />
    ))}
    <g className="vt-a-sweep" style={{ ['--sweep' as string]: '196px' }}>
      <line x1="18" y1="62" x2="18" y2="108" stroke={GOLD} strokeWidth="1.5" />
      <path d="M14 62 h8 l-4 5 z" fill={GOLD} />
    </g>
    <rect x="178" y="20" width="44" height="30" rx="3" fill="none" stroke={CHROME} />
    <rect className="vt-a-grow" style={{ animationDelay: '300ms' }} x="186" y="30" width="6" height="14" fill={INK} opacity="0.5" />
    <rect className="vt-a-grow" style={{ animationDelay: '600ms' }} x="196" y="26" width="6" height="18" fill={INK} opacity="0.7" />
    <rect className="vt-a-grow" style={{ animationDelay: '900ms' }} x="206" y="22" width="6" height="22" fill={GOLD} />
  </Frame>
);

/* 6 — Large format: sheet runs, CMYK drifts into register. */
const PrintBranding = () => (
  <Frame>
    <rect x="16" y="30" width="24" height="60" rx="4" fill="none" stroke={CHROME} />
    <rect x="200" y="30" width="24" height="60" rx="4" fill="none" stroke={CHROME} />
    <circle className="vt-a-spin" style={{ ['--ox' as string]: '28px', ['--oy' as string]: '60px' }} cx="28" cy="60" r="9" fill="none" stroke={INK} strokeDasharray="4 5" />
    <circle className="vt-a-spin" style={{ ['--ox' as string]: '212px', ['--oy' as string]: '60px' }} cx="212" cy="60" r="9" fill="none" stroke={INK} strokeDasharray="4 5" />
    <rect {...d(0)} x="52" y="34" width="136" height="52" rx="3" fill={INK} stroke={INK} pathLength={1} />
    {[
      { dx: '7px', dy: '5px', c: GOLD, delay: 0 },
      { dx: '-6px', dy: '4px', c: INK, delay: 300 },
      { dx: '4px', dy: '-6px', c: CHROME, delay: 600 }
    ].map((m, i) => (
      <g
        key={i}
        className="vt-a-register"
        style={{ ['--dx' as string]: m.dx, ['--dy' as string]: m.dy, animationDelay: `${m.delay}ms` }}
      >
        <circle cx="120" cy="60" r="11" fill="none" stroke={m.c} strokeWidth="1.2" />
        <line x1="120" y1="45" x2="120" y2="75" stroke={m.c} strokeWidth="1.2" />
        <line x1="105" y1="60" x2="135" y2="60" stroke={m.c} strokeWidth="1.2" />
      </g>
    ))}
    <line x1="40" y1="60" x2="52" y2="60" stroke={CHROME} className="vt-a-flow" />
    <line x1="188" y1="60" x2="200" y2="60" stroke={CHROME} className="vt-a-flow" />
    <rect {...d(1200)} x="62" y="94" width="48" height="6" rx="2" fill={INK} stroke={INK} pathLength={1} />
  </Frame>
);

/* 7 — A trophy traced, then struck. */
const Trophies = () => (
  <Frame>
    <path
      {...d(0)}
      d="M96 24 h48 v18 a24 24 0 0 1 -48 0 z"
      fill={GOLD}
      stroke={GOLD}
      pathLength={1}
    />
    <path {...d(300)} d="M96 28 h-12 a12 12 0 0 0 12 12" fill="none" stroke={GOLD} pathLength={1} />
    <path {...d(300)} d="M144 28 h12 a12 12 0 0 1 -12 12" fill="none" stroke={GOLD} pathLength={1} />
    <rect {...d(620)} x="114" y="64" width="12" height="16" fill={GOLD} stroke={GOLD} pathLength={1} />
    <rect {...d(820)} x="98" y="80" width="44" height="8" rx="2" fill={GOLD} stroke={GOLD} pathLength={1} />
    <rect {...d(1000)} x="90" y="88" width="60" height="10" rx="2" fill={INK} stroke={INK} pathLength={1} />
    <path
      className="vt-a-draw vt-a-press"
      style={{ animationDelay: '1200ms' }}
      d="M120 44 l4.4 9 9.9 1.4 -7.2 7 1.7 9.9 -8.8-4.6 -8.8 4.6 1.7-9.9 -7.2-7 9.9-1.4 z"
      fill={GOLD}
      stroke={GOLD}
      pathLength={1}
    />
    <line x1="34" y1="104" x2="206" y2="104" stroke={CHROME} />
    <circle className="vt-a-float" cx="52" cy="40" r="4" fill={GOLD} opacity="0.5" />
    <circle className="vt-a-float" style={{ animationDelay: '900ms' }} cx="192" cy="52" r="3" fill={GOLD} opacity="0.4" />
  </Frame>
);

/* 8 — Site plan: plots, roads, zoning. */
const TownPlanning = () => (
  <Frame>
    <rect x="14" y="14" width="212" height="92" rx="3" fill="none" stroke={CHROME} />
    <path d="M14 70 H226" stroke={INK} strokeWidth="2" className="vt-a-flow" />
    <path d="M120 14 V106" stroke={INK} strokeWidth="2" className="vt-a-flow" />
    {[
      { x: 24, y: 24, w: 38, h: 30, delay: 0 },
      { x: 68, y: 24, w: 44, h: 30, delay: 200 },
      { x: 128, y: 24, w: 40, h: 30, delay: 400 },
      { x: 174, y: 24, w: 44, h: 30, delay: 600 },
      { x: 24, y: 80, w: 44, h: 20, delay: 800 },
      { x: 74, y: 80, w: 38, h: 20, delay: 1000 },
      { x: 128, y: 80, w: 90, h: 20, delay: 1200 }
    ].map((p, i) => (
      <rect key={i} {...d(p.delay)} x={p.x} y={p.y} width={p.w} height={p.h} rx="2" fill={i === 2 ? GOLD : INK} stroke={i === 2 ? GOLD : INK} pathLength={1} />
    ))}
    <circle cx="120" cy="70" r="5" fill="none" stroke={GOLD} strokeWidth="1.5" />
    <circle className="vt-a-blink" cx="120" cy="70" r="2" fill={GOLD} />
  </Frame>
);

/* 9 — Wireframe resolving into a render. */
const Cgi = () => (
  <Frame>
    <g className="vt-a-float">
      <path {...d(0)} d="M78 86 L78 44 L120 26 L162 44 L162 86 Z" fill="none" stroke={CHROME} pathLength={1} />
      <path {...d(260)} d="M78 44 L120 62 L162 44" fill="none" stroke={CHROME} pathLength={1} />
      <path {...d(420)} d="M120 62 L120 104" fill="none" stroke={CHROME} pathLength={1} />
      <path className="vt-a-resolve" d="M78 44 L120 26 L120 62 Z" fill={GOLD} />
      <path className="vt-a-resolve" style={{ animationDelay: '220ms' }} d="M120 26 L162 44 L120 62 Z" fill={INK} opacity="0.65" />
      <path className="vt-a-resolve" style={{ animationDelay: '440ms' }} d="M78 44 L120 62 L120 104 L78 86 Z" fill={INK} opacity="0.4" />
      <path className="vt-a-resolve" style={{ animationDelay: '660ms' }} d="M162 44 L162 86 L120 104 L120 62 Z" fill={INK} opacity="0.25" />
    </g>
    <line x1="40" y1="104" x2="200" y2="104" stroke={CHROME} />
    <circle cx="40" cy="34" r="6" fill="none" stroke={GOLD} strokeWidth="1.2" />
    <line x1="44" y1="38" x2="60" y2="50" stroke={GOLD} strokeWidth="1.2" className="vt-a-flow" />
    <rect {...d(1200)} x="178" y="24" width="42" height="7" rx="2" fill={INK} stroke={INK} pathLength={1} />
  </Frame>
);

/* 10 — RFQ out, vendors respond, compliance clears. */
const Procurement = () => (
  <Frame>
    <rect {...d(0)} x="16" y="38" width="36" height="46" rx="3" fill={INK} stroke={INK} pathLength={1} />
    <line x1="24" y1="50" x2="44" y2="50" stroke={CHROME} />
    <line x1="24" y1="58" x2="44" y2="58" stroke={CHROME} />
    <line x1="24" y1="66" x2="38" y2="66" stroke={CHROME} />
    {[34, 61, 88].map((y, i) => (
      <path
        key={i}
        d={`M56 61 C 82 61, 86 ${y}, 108 ${y}`}
        fill="none"
        stroke={CHROME}
        className="vt-a-flow"
        style={{ animationDelay: `${i * 300}ms` }}
      />
    ))}
    {[26, 53, 80].map((y, i) => (
      <rect key={i} {...d(400 + i * 220)} x="110" y={y} width="42" height="16" rx="3" fill={i === 1 ? GOLD : INK} stroke={i === 1 ? GOLD : INK} pathLength={1} />
    ))}
    {[34, 61, 88].map((y, i) => (
      <path
        key={i}
        d={`M154 ${y} C 176 ${y}, 178 61, 196 61`}
        fill="none"
        stroke={CHROME}
        className="vt-a-flow"
        style={{ animationDelay: `${600 + i * 300}ms` }}
      />
    ))}
    <circle {...d(1400)} cx="208" cy="61" r="14" fill={GOLD} stroke={GOLD} pathLength={1} />
    <path className="vt-a-blink" style={{ animationDelay: '1600ms' }} d="M201 61 l5 5 10 -11" fill="none" stroke="var(--on-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Frame>
);

const VIZ: Record<string, React.FC> = {
  'digital-marketing': PaidMedia,
  'website-development': WebMobile,
  'ecommerce-solutions': Ecommerce,
  'creative-studio': BrandIdentity,
  'graphic-design-video': DesignVideo,
  'printing-branding': PrintBranding,
  'gifts-awards-trophies': Trophies,
  'architecture-town-planning': TownPlanning,
  '3d-visualization-animation': Cgi,
  'technical-procurement': Procurement
};

export const ServiceViz: React.FC<{ serviceId: string }> = ({ serviceId }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setLive(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), {
      rootMargin: '120px 0px'
    });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const Diagram = VIZ[serviceId];
  if (!Diagram) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`vt-viz relative h-24 sm:h-28 -mx-5 sm:-mx-6 -mt-5 sm:-mt-6 mb-4 border-b border-[var(--line)] bg-[var(--bone)] overflow-hidden rounded-t-2xl ${
        live ? 'is-live' : ''
      }`}
    >
      <Diagram />
    </div>
  );
};
