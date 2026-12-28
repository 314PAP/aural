export function SacredGeometryBackdrop() {
  const outerCircles = Array.from({ length: 12 }, (_, idx) => {
    const angle = (idx * Math.PI * 2) / 12;
    return {
      cx: 600 + Math.cos(angle) * 270,
      cy: 450 + Math.sin(angle) * 270,
      key: `outer-${idx}`,
    };
  });

  const innerCircles = Array.from({ length: 6 }, (_, idx) => {
    const angle = (idx * Math.PI * 2) / 6;
    return {
      cx: 600 + Math.cos(angle) * 145,
      cy: 450 + Math.sin(angle) * 145,
      key: `inner-${idx}`,
    };
  });

  const starDust = Array.from({ length: 34 }, (_, idx) => {
    const seed = idx * 137.508;
    const dist = 95 + ((idx * 89) % 490);
    const angle = (seed * Math.PI) / 180;
    return {
      x: 600 + Math.cos(angle) * dist * 1.2,
      y: 450 + Math.sin(angle) * dist * 0.9,
      r: idx % 4 === 0 ? 2.1 : 1.25,
      opacity: idx % 3 === 0 ? 0.62 : 0.34,
      key: `dust-${idx}`,
    };
  });

  const polygonPoints = (radius: number, sides: number, offset = 0): string =>
    Array.from({ length: sides }, (_, idx) => {
      const a = (idx * Math.PI * 2) / sides + offset;
      return `${(600 + Math.cos(a) * radius).toFixed(1)},${(450 + Math.sin(a) * radius).toFixed(1)}`;
    }).join(' ');

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      style={{ contain: 'strict', transform: 'translateZ(0)' }}
    >
      {/* Živé barevné tekuté tvary prosvítající a promítající se do skleněné desky */}
      <svg
        viewBox="0 0 1200 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        style={{ color: 'var(--theme-accent)' }}
      >
        <defs>
          <radialGradient id="aurora-cyan" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1ca8d6" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#0d5b8f" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#031220" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="aurora-emerald" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#20c48e" stopOpacity="0.42" />
            <stop offset="55%" stopColor="#0d6e52" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#031611" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="aurora-violet" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8c5ef0" stopOpacity="0.46" />
            <stop offset="55%" stopColor="#4c28a8" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0b061a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="aurora-amber" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#de8f35" stopOpacity="0.4" />
            <stop offset="55%" stopColor="#944d14" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#170c03" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="aurora-rose" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d95f8c" stopOpacity="0.38" />
            <stop offset="55%" stopColor="#872248" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#17050e" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="step-aura-tint" cx="50%" cy="42%" r="62%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.34" />
            <stop offset="48%" stopColor="currentColor" stopOpacity="0.15" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="node-halo-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.72" />
            <stop offset="55%" stopColor="currentColor" stopOpacity="0.2" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="frosted-vignette" cx="50%" cy="46%" r="72%">
            <stop offset="0%" stopColor="#030814" stopOpacity="0.12" />
            <stop offset="65%" stopColor="#020610" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#010308" stopOpacity="0.68" />
          </radialGradient>
          <linearGradient id="glass-caustic-arc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.48" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="0.14" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Pomalu plynoucí barevné koule za skleněnou deskou (žádné blikání ani zoom) */}
        <g>
          <ellipse className="aurora-blob-a" cx="240" cy="210" rx="440" ry="330" fill="url(#aurora-cyan)" />
          <ellipse className="aurora-blob-b" cx="980" cy="240" rx="420" ry="320" fill="url(#aurora-violet)" />
          <ellipse className="aurora-blob-c" cx="320" cy="740" rx="400" ry="300" fill="url(#aurora-emerald)" />
          <ellipse className="aurora-blob-d" cx="920" cy="720" rx="410" ry="310" fill="url(#aurora-amber)" />
          <ellipse className="aurora-blob-e" cx="620" cy="460" rx="360" ry="290" fill="url(#aurora-rose)" />
        </g>

        {/* Barva aktivního kroku promítající se do celé plochy skleněné desky */}
        <rect x="0" y="0" width="1200" height="900" fill="url(#step-aura-tint)" />

        {/* Hluboká protiběžná vrstva posvátné geometrie pro prostorovou hloubku za sklem */}
        <g className="sacred-orbit-counter" style={{ transformOrigin: '600px 450px' }}>
          <g fill="none" stroke="currentColor" strokeWidth="0.95" opacity="0.28">
            <circle cx="600" cy="450" r="340" strokeDasharray="4 10" />
            <circle cx="600" cy="450" r="475" strokeOpacity="0.6" />
            <polygon points={polygonPoints(520, 12, 0)} strokeOpacity="0.54" />
            <polygon points={polygonPoints(390, 12, Math.PI / 12)} strokeOpacity="0.46" />
            <polygon points={polygonPoints(215, 4, Math.PI / 4)} strokeOpacity="0.5" />
          </g>
        </g>

        {/* Svítící posvátná geometrie — měkká světelná záře pod ostrou světelnou linií */}
        <g className="sacred-orbit-slow" style={{ transformOrigin: '600px 450px' }}>
          <g fill="none" stroke="currentColor" strokeWidth="5.2" opacity="0.16">
            <circle cx="600" cy="450" r="145" />
            <circle cx="600" cy="450" r="270" />
            <circle cx="600" cy="450" r="405" />
            {innerCircles.map((c) => (
              <circle key={`glow-${c.key}`} cx={c.cx} cy={c.cy} r="145" />
            ))}
            <polygon points={polygonPoints(330, 8, Math.PI / 8)} />
            <polygon points={polygonPoints(270, 3, -Math.PI / 2)} />
            <polygon points={polygonPoints(270, 3, Math.PI / 2)} />
          </g>

          <g fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.58">
            <circle cx="600" cy="450" r="95" strokeOpacity="0.44" />
            <circle cx="600" cy="450" r="145" />
            <circle cx="600" cy="450" r="270" strokeOpacity="0.9" />
            <circle cx="600" cy="450" r="405" strokeOpacity="0.68" />
            <circle cx="600" cy="450" r="535" strokeOpacity="0.46" strokeDasharray="8 12" />

            {innerCircles.map((c) => (
              <circle key={c.key} cx={c.cx} cy={c.cy} r="145" strokeOpacity="0.72" />
            ))}
            {outerCircles.map((c) => (
              <circle key={c.key} cx={c.cx} cy={c.cy} r="175" strokeOpacity="0.44" />
            ))}

            <polygon points={polygonPoints(330, 8, Math.PI / 8)} strokeOpacity="0.7" />
            <polygon points={polygonPoints(460, 8, Math.PI / 8)} strokeOpacity="0.46" />
            <polygon points={polygonPoints(270, 6, 0)} strokeOpacity="0.62" />
            <polygon points={polygonPoints(270, 6, Math.PI / 6)} strokeOpacity="0.44" />
            <polygon points={polygonPoints(270, 3, -Math.PI / 2)} strokeOpacity="0.52" />
            <polygon points={polygonPoints(270, 3, Math.PI / 2)} strokeOpacity="0.52" />

            <line x1="600" y1="0" x2="600" y2="900" strokeOpacity="0.26" />
            <line x1="0" y1="450" x2="1200" y2="450" strokeOpacity="0.26" />
            <line x1="150" y1="0" x2="1050" y2="900" strokeOpacity="0.22" />
            <line x1="1050" y1="0" x2="150" y2="900" strokeOpacity="0.22" />
          </g>

          {/* Světelné uzly v průsečících posvátné geometrie */}
          {innerCircles.map((c) => (
            <g key={`node-in-${c.key}`}>
              <circle cx={c.cx} cy={c.cy} r="18" fill="url(#node-halo-grad)" />
              <circle cx={c.cx} cy={c.cy} r="2.8" fill="currentColor" opacity="0.78" />
            </g>
          ))}
          {outerCircles.map((c) => (
            <g key={`node-out-${c.key}`}>
              <circle cx={c.cx} cy={c.cy} r="11" fill="url(#node-halo-grad)" opacity="0.72" />
              <circle cx={c.cx} cy={c.cy} r="2" fill="currentColor" opacity="0.52" />
            </g>
          ))}
        </g>

        {/* Klidný světelný hvězdný prach po celé ploše */}
        <g fill="currentColor">
          {starDust.map((dot) => (
            <circle key={dot.key} cx={dot.x} cy={dot.y} r={dot.r} opacity={dot.opacity} />
          ))}
        </g>

        {/* Lomové světelné oblouky v rozích skleněné desky */}
        <path
          d="M -60 220 Q 190 70 430 -40"
          fill="none"
          stroke="url(#glass-caustic-arc)"
          strokeWidth="2.8"
          opacity="0.64"
        />
        <path
          d="M 1260 660 Q 1000 830 740 940"
          fill="none"
          stroke="url(#glass-caustic-arc)"
          strokeWidth="2.6"
          opacity="0.58"
        />

        <rect x="0" y="0" width="1200" height="900" fill="url(#frosted-vignette)" />
      </svg>

      {/* Jemný povrchový film matného skla přes celou obrazovku */}
      <div className="frosted-glass-sheet absolute inset-0" />
    </div>
  );
}
