import type { CSSProperties } from 'react';
import { GROUNDING_STEPS } from '../data/groundingSteps';
import type { GroundingStepConfig, Locale } from '../data/groundingTypes';
import { usePressPulse } from '../hooks/usePressPulse';

interface MusicalKeysBarProps {
  locale: Locale;
  activeStepId: GroundingStepConfig['id'] | null;
  melodyStepId?: GroundingStepConfig['id'] | null;
  groupAriaLabel: string;
  onPlayKey: (index: number) => void;
}

const OUTER_OCT = '30,3 70,3 97,30 97,70 70,97 30,97 3,70 3,30';
const MID_OCT = '33,12 67,12 88,33 88,67 67,88 33,88 12,67 12,33';

export function MusicalKeysBar({
  locale,
  activeStepId,
  melodyStepId = null,
  groupAriaLabel,
  onPlayKey,
}: MusicalKeysBarProps) {
  const { pressedKey, triggerPress } = usePressPulse(300);

  return (
    <div
      role="group"
      aria-label={groupAriaLabel}
      className="oct-stage flex items-center justify-center gap-[clamp(0.55rem,2.1vw,1.4rem)] py-[0.3rem]"
    >
      {GROUNDING_STEPS.map((step, index) => {
        const isActive = activeStepId === step.id;
        const isPlaying = melodyStepId === step.id;
        const isLit = isActive || isPlaying;
        const { orbLight, orbCore, orbShadow, accentRgb, accentHex } = step.palette;
        const clipId = `liquid-oct-clip-${step.id}`;
        const rimGradId = `liquid-rim-${step.id}`;
        const bodyGradId = `liquid-body-${step.id}`;
        const causticId = `liquid-caustic-${step.id}`;
        const meniscusId = `liquid-meniscus-${step.id}`;

        return (
          <div
            key={step.id}
            className="oct-well relative shrink-0"
            style={{ '--oct-rgb': accentRgb } as CSSProperties}
          >
            <span
              aria-hidden="true"
              className="oct-glow-breath pointer-events-none absolute -inset-[8%] rounded-full"
              style={{
                background: `radial-gradient(circle, rgba(${accentRgb}, ${isLit ? 0.84 : 0.62}) 0%, rgba(${accentRgb}, 0.24) 48%, transparent 76%)`,
                animationDelay: `${index * -1.3}s`,
              }}
            />
            <button
              type="button"
              data-active={isActive ? 'true' : 'false'}
              data-playing={isPlaying ? 'true' : 'false'}
              data-pressed={pressedKey === step.id ? 'true' : 'false'}
              aria-current={isActive ? 'step' : undefined}
              aria-label={`${step.count} ${step.shortLabel[locale]}`}
              onClick={() => {
                triggerPress(step.id);
                onPlayKey(index);
              }}
              className="oct-liquid-btn relative z-10 cursor-pointer bg-transparent border-0 p-0 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                outlineColor: accentHex,
                filter: isLit
                  ? `drop-shadow(0 0 16px rgba(${accentRgb}, 0.86))`
                  : `drop-shadow(0 0 10px rgba(${accentRgb}, 0.58)) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.5))`,
              }}
            >
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="relative z-10 w-full h-full block overflow-visible"
            >
              <defs>
                <clipPath id={clipId}>
                  <polygon points={OUTER_OCT} />
                </clipPath>

                {/* Průhledné barevné tělo tekutého skla s lomem světla */}
                <linearGradient id={bodyGradId} x1="16%" y1="4%" x2="84%" y2="96%">
                  <stop offset="0%" stopColor={orbLight} stopOpacity={isLit ? '0.78' : '0.56'} />
                  <stop offset="34%" stopColor={orbCore} stopOpacity={isLit ? '0.58' : '0.38'} />
                  <stop offset="70%" stopColor={orbShadow} stopOpacity={isLit ? '0.68' : '0.52'} />
                  <stop offset="100%" stopColor={accentHex} stopOpacity={isLit ? '0.84' : '0.62'} />
                </linearGradient>

                {/* Chromatický refrakční okraj skleněné čočky */}
                <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={orbLight} stopOpacity={isLit ? '0.98' : '0.84'} />
                  <stop offset="38%" stopColor={accentHex} stopOpacity={isLit ? '0.82' : '0.58'} />
                  <stop offset="72%" stopColor={orbCore} stopOpacity="0.65" />
                  <stop offset="100%" stopColor={orbLight} stopOpacity={isLit ? '0.94' : '0.72'} />
                </linearGradient>

                {/* Spodní optická kaustika (světlo ohnuté čočkou dolů) */}
                <radialGradient id={causticId} cx="52%" cy="84%" r="48%">
                  <stop offset="0%" stopColor={orbLight} stopOpacity={isLit ? '0.92' : '0.66'} />
                  <stop offset="48%" stopColor={accentHex} stopOpacity={isLit ? '0.62' : '0.38'} />
                  <stop offset="100%" stopColor={orbCore} stopOpacity="0" />
                </radialGradient>

                {/* Horní tekutý meniskus (mokrý lesk) */}
                <radialGradient id={meniscusId} cx="36%" cy="22%" r="44%">
                  <stop offset="0%" stopColor={orbLight} stopOpacity={isLit ? '0.88' : '0.68'} />
                  <stop offset="65%" stopColor={orbLight} stopOpacity="0.22" />
                  <stop offset="100%" stopColor={orbLight} stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Hlavní čirá skleněná čočka */}
              <polygon
                points={OUTER_OCT}
                fill={`url(#${bodyGradId})`}
                stroke={`url(#${rimGradId})`}
                strokeWidth={isLit ? '2.4' : '1.9'}
              />

              {/* Vnitřní lomené vrstvy a plynoucí lesk */}
              <g clipPath={`url(#${clipId})`}>
                {/* Spodní kaustická záře */}
                <ellipse cx="52" cy="82" rx="34" ry="20" fill={`url(#${causticId})`} />

                {/* Horní zakřivený odlesk tekuté kapky */}
                <path
                  d="M 18 32 C 26 11, 70 8, 84 26 C 68 20, 42 22, 18 32 Z"
                  fill={`url(#${meniscusId})`}
                />

                {/* Pohyblivý šikmý odlesk při kontaktu nebo melodii */}
                <rect
                  className="oct-sheen-bar"
                  x="-36"
                  y="-16"
                  width="32"
                  height="136"
                  transform="rotate(28 50 50)"
                  fill={orbLight}
                  fillOpacity="0.28"
                />

                {/* Vnitřní průsvitná fazeta pro hloubku čočky */}
                <polygon
                  points={MID_OCT}
                  fill="none"
                  stroke={orbLight}
                  strokeOpacity={isLit ? '0.46' : '0.24'}
                  strokeWidth="0.9"
                />

                {/* Jemný rohový lom světla */}
                <g stroke={orbLight} strokeOpacity={isLit ? '0.45' : '0.22'} strokeWidth="0.75">
                  <line x1="30" y1="3" x2="33" y2="12" />
                  <line x1="70" y1="3" x2="67" y2="12" />
                  <line x1="97" y1="30" x2="88" y2="33" />
                  <line x1="3" y1="30" x2="12" y2="33" />
                  <line x1="70" y1="97" x2="67" y2="88" />
                  <line x1="30" y1="97" x2="33" y2="88" />
                </g>

                {/* Měkká světelná kapka uvnitř skla */}
                <ellipse
                  cx="50"
                  cy="49"
                  rx={isLit ? '13' : '9'}
                  ry={isLit ? '10' : '7'}
                  fill={orbLight}
                  fillOpacity={isLit ? '0.32' : '0.16'}
                  className="oct-core-drop"
                />
                <circle
                  cx="42"
                  cy="31"
                  r="3.2"
                  fill={orbLight}
                  fillOpacity={isLit ? '0.88' : '0.58'}
                />
                {/* Jemný spodní protiodlesk čočky */}
                <path
                  d="M 28 76 C 44 88, 66 86, 80 70 C 66 78, 46 80, 28 76 Z"
                  fill={orbLight}
                  fillOpacity={isLit ? '0.42' : '0.2'}
                />
              </g>
            </svg>
            </button>
          </div>
        );
      })}
    </div>
  );
}
