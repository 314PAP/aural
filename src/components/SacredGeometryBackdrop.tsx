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

  const octagonPoints = (radius: number): string =>
    Array.from({ length: 8 }, (_, idx) => {
      const a = (idx * Math.PI * 2) / 8 + Math.PI / 8;
      return `${(600 + Math.cos(a) * radius).toFixed(1)},${(450 + Math.sin(a) * radius).toFixed(1)}`;
    }).join(' ');

  const hexPoints = (radius: number, offset = 0): string =>
    Array.from({ length: 6 }, (_, idx) => {
      const a = (idx * Math.PI * 2) / 6 + offset;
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
            <stop offset="0%" stopColor="#3ce6ff" stopOpacity="0.46" />
            <stop offset="55%" stopColor="#1280a6" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#041522" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="aurora-emerald" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#42f0b0" stopOpacity="0.38" />
            <stop offset="55%" stopColor="#14805c" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#031611" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="aurora-violet" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#b28cff" stopOpacity="0.42" />
            <stop offset="55%" stopColor="#5e36c4" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0b061a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="aurora-amber" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f7b254" stopOpacity="0.36" />
            <stop offset="55%" stopColor="#b8661d" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#170c03" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="aurora-rose" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f584a8" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#9e2d56" stopOpacity="0.13" />
            <stop offset="100%" stopColor="#17050e" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="step-aura-tint" cx="50%" cy="44%" r="58%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
            <stop offset="60%" stopColor="currentColor" stopOpacity="0.08" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="frosted-vignette" cx="50%" cy="46%" r="68%">
            <stop offset="0%" stopColor="#040812" stopOpacity="0.24" />
            <stop offset="62%" stopColor="#03060f" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#02040a" stopOpacity="0.72" />
          </radialGradient>
        </defs>

        {/* Pomalu plynoucí barevné koule za sklem (žádné blikání ani zoom) */}
        <g>
          <ellipse
            className="aurora-blob-a"
            cx="240"
            cy="210"
            rx="420"
            ry="320"
            fill="url(#aurora-cyan)"
          />
          <ellipse
            className="aurora-blob-b"
            cx="980"
            cy="240"
            rx="400"
            ry="310"
            fill="url(#aurora-violet)"
          />
          <ellipse
            className="aurora-blob-c"
            cx="320"
            cy="740"
            rx="380"
            ry="290"
            fill="url(#aurora-emerald)"
          />
          <ellipse
            className="aurora-blob-d"
            cx="920"
            cy="720"
            rx="390"
            ry="300"
            fill="url(#aurora-amber)"
          />
          <ellipse
            className="aurora-blob-e"
            cx="620"
            cy="460"
            rx="340"
            ry="280"
            fill="url(#aurora-rose)"
          />
        </g>

        {/* Aktuální barevný nádech kroku svázaný s celou stránkou */}
        <rect x="0" y="0" width="1200" height="900" fill="url(#step-aura-tint)" />

        {/* Posvátná geometrie prosvítající skrz matné sklo */}
        <g fill="none" stroke="currentColor" strokeWidth="1.05" opacity="0.34">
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

          <polygon points={octagonPoints(330)} strokeOpacity="0.56" />
          <polygon points={octagonPoints(460)} strokeOpacity="0.34" />
          <polygon points={hexPoints(270, 0)} strokeOpacity="0.48" />
          <polygon points={hexPoints(270, Math.PI / 6)} strokeOpacity="0.34" />

          <line x1="600" y1="0" x2="600" y2="900" strokeOpacity="0.2" />
          <line x1="0" y1="450" x2="1200" y2="450" strokeOpacity="0.2" />
          <line x1="150" y1="0" x2="1050" y2="900" strokeOpacity="0.16" />
          <line x1="1050" y1="0" x2="150" y2="900" strokeOpacity="0.16" />
        </g>

        {/* Tmavá matná skleněná clona spojující pozadí do hlubokého dark glassmorphismu */}
        <rect x="0" y="0" width="1200" height="900" fill="url(#frosted-vignette)" />
      </svg>

      {/* Jemný povrchový film matného skla přes celou obrazovku */}
      <div className="frosted-glass-sheet absolute inset-0" />
    </div>
  );
}
