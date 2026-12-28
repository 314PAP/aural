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
      className="cube-stage w-full max-w-[min(100%,29rem)] mx-auto grid grid-cols-5 place-items-center gap-[min(1.8vw,2dvh,1.3rem)] py-[min(0.6dvh,0.25rem)]"
    >
      {GROUNDING_STEPS.map((step, index) => {
        const isActive = activeStepId === step.id;
        const isPlaying = melodyStepId === step.id;
        const isLit = isActive || isPlaying;
        const { orbLight, orbCore, orbShadow, accentRgb, accentHex } = step.palette;

        return (
          <button
            key={step.id}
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
            className="glass-cube-key relative shrink-0 cursor-pointer p-0 focus-visible:outline-2 focus-visible:outline-offset-3"
            style={
              {
                '--cube-rgb': accentRgb,
                outlineColor: accentHex,
              } as CSSProperties
            }
          >
            {/* Vnitřní zářivé jádro svítící hluboko uvnitř skleněné kostky */}
            <span
              aria-hidden="true"
              className="cube-core-glow pointer-events-none absolute inset-[14%] rounded-[0.46rem]"
              style={{
                background: `radial-gradient(circle at 50% 52%, rgba(${accentRgb}, ${isLit ? 0.92 : 0.68}) 0%, ${orbCore} 40%, ${orbShadow}44 68%, transparent 84%)`,
                animationDelay: `${index * -1.2}s`,
              }}
            />

            {/* Jemná krystalická posvátná geometrie vyrytá uvnitř skleněné kostky */}
            <svg
              viewBox="0 0 64 64"
              aria-hidden="true"
              className="pointer-events-none absolute inset-[10%] w-[80%] h-[80%] opacity-85"
            >
              <rect
                x="11"
                y="11"
                width="42"
                height="42"
                rx="9"
                fill="none"
                stroke={orbLight}
                strokeOpacity={isLit ? '0.62' : '0.32'}
                strokeWidth="1.05"
              />
              <rect
                x="19"
                y="19"
                width="26"
                height="26"
                rx="5"
                transform="rotate(45 32 32)"
                fill="none"
                stroke={accentHex}
                strokeOpacity={isLit ? '0.72' : '0.42'}
                strokeWidth="0.95"
              />
              <circle
                cx="32"
                cy="32"
                r="7.5"
                fill="none"
                stroke={orbLight}
                strokeOpacity={isLit ? '0.76' : '0.44'}
                strokeWidth="0.95"
              />
              <circle
                cx="32"
                cy="32"
                r={isLit ? '3.4' : '2.4'}
                fill={orbLight}
                fillOpacity={isLit ? '0.9' : '0.58'}
              />
            </svg>

            {/* Horní skleněný lom a spodní kaustická záře kostky (bez bílé) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[8%] left-[12%] right-[12%] h-[22%] rounded-[0.38rem]"
              style={{
                background: `linear-gradient(180deg, ${orbLight}75 0%, transparent 100%)`,
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[9%] left-[16%] right-[16%] h-[18%] rounded-[0.38rem]"
              style={{
                background: `radial-gradient(ellipse at 50% 80%, ${orbLight}${isLit ? 'ad' : '72'} 0%, transparent 78%)`,
              }}
            />
          </button>
        );
      })}
    </div>
  );
}
