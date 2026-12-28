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
      className="cube-stage flex items-center justify-center gap-[clamp(0.55rem,2.1vw,1.35rem)] py-[0.2rem]"
    >
      {GROUNDING_STEPS.map((step, index) => {
        const isActive = activeStepId === step.id;
        const isPlaying = melodyStepId === step.id;
        const isLit = isActive || isPlaying;
        const { orbLight, orbCore, accentRgb, accentHex } = step.palette;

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
            {/* Vnitřní záře svítící z jádra skleněné kostky */}
            <span
              aria-hidden="true"
              className="cube-core-glow pointer-events-none absolute inset-[14%] rounded-[0.45rem]"
              style={{
                background: `radial-gradient(circle at 50% 52%, rgba(${accentRgb}, ${isLit ? 0.86 : 0.6}) 0%, ${orbCore} 38%, transparent 78%)`,
                animationDelay: `${index * -1.2}s`,
              }}
            />

            {/* Vnitřní skosená hrana kostky pro hloubku lomu světla */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[11%] rounded-[0.48rem]"
              style={{
                border: `1px solid rgba(${accentRgb}, ${isLit ? 0.56 : 0.3})`,
                boxShadow: `inset 0 1px 0 ${orbLight}44`,
              }}
            />

            {/* Horní a spodní optický odlesk hrany skleněné kostky (bez bílé) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[9%] left-[14%] right-[14%] h-[20%] rounded-[0.35rem]"
              style={{
                background: `linear-gradient(180deg, ${orbLight}66 0%, transparent 100%)`,
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[10%] left-[18%] right-[18%] h-[16%] rounded-[0.35rem]"
              style={{
                background: `radial-gradient(ellipse at 50% 80%, ${orbLight}${isLit ? '99' : '66'} 0%, transparent 78%)`,
              }}
            />
          </button>
        );
      })}
    </div>
  );
}
