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

  const starDust = Array.from({ length: 28 }, (_, idx) => {
    const seed = idx * 137.508;
    const dist = 110 + ((idx * 89) % 460);
    const angle = (seed * Math.PI) / 180;
    return {
      x: 600 + Math.cos(angle) * dist * 1.18,
      y: 450 + Math.sin(angle) * dist * 0.88,
      r: idx % 5 === 0 ? 1.7 : 1.05,
      opacity: idx % 3 === 0 ? 0.42 : 0.22,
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
      {/* Živé barevné tekuté tvary prosvítající hluboko skrz matné tmavé sklo */}
      <svg
        viewBox="0 0 1200 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        style={{ color: 'var(--theme-accent)' }}
      >
        <defs>
          <radialGradient id="aurora-cyan" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3ce6ff" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#1280a6" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#041522" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="aurora-emerald" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#42f0b0" stopOpacity="0.4" />
            <stop offset="55%" stopColor="#14805c" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#031611" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="aurora-violet" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#b28cff" stopOpacity="0.44" />
            <stop offset="55%" stopColor="#5e36c4" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0b061a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="aurora-amber" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f7b254" stopOpacity="0.38" />
            <stop offset="55%" stopColor="#b8661d" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#170c03" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="aurora-rose" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f584a8" stopOpacity="0.36" />
            <stop offset="55%" stopColor="#9e2d56" stopOpacity="0.13" />
            <stop offset="100%" stopColor="#17050e" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="step-aura-tint" cx="50%" cy="44%" r="58%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
            <stop offset="58%" stopColor="currentColor" stopOpacity="0.09" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="frosted-vignette" cx="50%" cy="46%" r="68%">
            <stop offset="0%" stopColor="#040812" stopOpacity="0.22" />
            <stop offset="62%" stopColor="#03060f" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#02040a" stopOpacity="0.72" />
          </radialGradient>
          <linearGradient id="glass-caustic-arc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.34" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="0.08" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Pomalu plynoucí barevné koule za sklem (žádné blikání ani zoom) */}
        <g>
          <ellipse className="aurora-blob-a" cx="240" cy="210" rx="420" ry="320" fill="url(#aurora-cyan)" />
          <ellipse className="aurora-blob-b" cx="980" cy="240" rx="400" ry="310" fill="url(#aurora-violet)" />
          <ellipse className="aurora-blob-c" cx="320" cy="740" rx="380" ry="290" fill="url(#aurora-emerald)" />
          <ellipse className="aurora-blob-d" cx="920" cy="720" rx="390" ry="300" fill="url(#aurora-amber)" />
          <ellipse className="aurora-blob-e" cx="620" cy="460" rx="340" ry="280" fill="url(#aurora-rose)" />
        </g>

        {/* Aktuální barevný nádech kroku svázaný s celou stránkou */}
        <rect x="0" y="0" width="1200" height="900" fill="url(#step-aura-tint)" />

        {/* Posvátná geometrie a Metatronova hvězda prosvítající skrz matné sklo */}
        <g fill="none" stroke="currentColor" strokeWidth="1.05" opacity="0.36">
          <circle cx="600" cy="450" r="145" />
          <circle cx="600" cy="450" r="270" strokeOpacity="0.82" />
          <circle cx="600" cy="450" r="405" strokeOpacity="0.56" />
          <circle cx="600" cy="450" r="535" strokeOpacity="0.36" strokeDasharray="8 12" />

          {innerCircles.map((c) => (
            <circle key={c.key} cx={c.cx} cy={c.cy} r="145" strokeOpacity="0.62" />
          ))}
          {outerCircles.map((c) => (
            <circle key={c.key} cx={c.cx} cy={c.cy} r="175" strokeOpacity="0.32" />
          ))}

          {/* Vnořené osmiúhelníky, šestiúhelníky a posvátné trojúhelníky */}
          <polygon points={polygonPoints(330, 8, Math.PI / 8)} strokeOpacity="0.56" />
          <polygon points={polygonPoints(460, 8, Math.PI / 8)} strokeOpacity="0.34" />
          <polygon points={polygonPoints(270, 6, 0)} strokeOpacity="0.48" />
          <polygon points={polygonPoints(270, 6, Math.PI / 6)} strokeOpacity="0.34" />
          <polygon points={polygonPoints(270, 3, -Math.PI / 2)} strokeOpacity="0.38" />
          <polygon points={polygonPoints(270, 3, Math.PI / 2)} strokeOpacity="0.38" />

          <line x1="600" y1="0" x2="600" y2="900" strokeOpacity="0.2" />
          <line x1="0" y1="450" x2="1200" y2="450" strokeOpacity="0.2" />
          <line x1="150" y1="0" x2="1050" y2="900" strokeOpacity="0.16" />
          <line x1="1050" y1="0" x2="150" y2="900" strokeOpacity="0.16" />
        </g>

        {/* Světelné uzly v průsečících Květu života a jemný hvězdný prach */}
        <g fill="currentColor">
          {innerCircles.map((c) => (
            <circle key={`node-in-${c.key}`} cx={c.cx} cy={c.cy} r="2.2" opacity="0.48" />
          ))}
          {outerCircles.map((c) => (
            <circle key={`node-out-${c.key}`} cx={c.cx} cy={c.cy} r="1.6" opacity="0.28" />
          ))}
          {starDust.map((dot) => (
            <circle key={dot.key} cx={dot.x} cy={dot.y} r={dot.r} opacity={dot.opacity} />
          ))}
        </g>

        {/* Jemné lomové světelné oblouky u okrajů matného skla */}
        <path
          d="M -60 220 Q 190 70 430 -40"
          fill="none"
          stroke="url(#glass-caustic-arc)"
          strokeWidth="2.4"
          opacity="0.52"
        />
        <path
          d="M 1260 660 Q 1000 830 740 940"
          fill="none"
          stroke="url(#glass-caustic-arc)"
          strokeWidth="2.2"
          opacity="0.46"
        />

        {/* Tmavá matná skleněná clona spojující pozadí do hlubokého dark glassmorphismu */}
        <rect x="0" y="0" width="1200" height="900" fill="url(#frosted-vignette)" />
      </svg>

      {/* Jemný povrchový film matného skla přes celou obrazovku */}
      <div className="frosted-glass-sheet absolute inset-0" />
    </div>
  );
}
