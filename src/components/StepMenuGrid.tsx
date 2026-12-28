import { ArrowRight, X } from 'lucide-react';
import type { Locale, UiCopy } from '../data/groundingTypes';
import { usePressPulse } from '../hooks/usePressPulse';
import { MusicalKeysBar } from './MusicalKeysBar';

interface StepMenuGridProps {
  locale: Locale;
  copy: UiCopy;
  onStart: () => void;
  onExit: () => void;
  onPlayKey: (index: number) => void;
}

export function StepMenuGrid({
  locale,
  copy,
  onStart,
  onExit,
  onPlayKey,
}: StepMenuGridProps) {
  const { pressedKey, triggerPress } = usePressPulse(280);

  return (
    <div className="calm-appear w-full max-w-[min(100%,42rem)] mx-auto flex flex-col items-center text-center gap-[clamp(0.85rem,2vh,1.35rem)]">
      <h1
        className="type-hero font-semibold text-[var(--theme-text)]"
        style={{ textShadow: '0 0 26px rgba(var(--theme-accent-rgb), 0.3)' }}
      >
        {copy.menuHeadline}
      </h1>

      <div className="glass-control-dock w-full max-w-[min(100%,35rem)] px-[clamp(0.85rem,3vw,1.5rem)] py-[clamp(0.8rem,2vh,1.2rem)] flex flex-col items-center gap-[clamp(0.75rem,1.8vh,1.1rem)]">
        <MusicalKeysBar
          locale={locale}
          activeStepId={null}
          groupAriaLabel={copy.orbsGroupAria}
          onPlayKey={onPlayKey}
        />

        <div className="flex flex-wrap items-center justify-center gap-[clamp(0.65rem,1.8vw,1rem)]">
          <button
            type="button"
            data-pressed={pressedKey === 'start' ? 'true' : 'false'}
            onClick={() => {
              triggerPress('start');
              onStart();
            }}
            className="liquid-btn-primary type-body font-semibold inline-flex items-center gap-[0.5em] px-[2em] py-[0.76em] min-h-[2.9rem] rounded-full whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--theme-accent)]"
          >
            <span className="relative z-10">{copy.startButton}</span>
            <ArrowRight className="relative z-10 w-[1.05em] h-[1.05em] shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            data-pressed={pressedKey === 'exit' ? 'true' : 'false'}
            onClick={() => {
              triggerPress('exit');
              onExit();
            }}
            className="liquid-btn-glass type-body font-medium inline-flex items-center gap-[0.45em] px-[1.5em] py-[0.76em] min-h-[2.9rem] rounded-full text-[var(--theme-text-soft)] hover:text-[var(--theme-text)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
          >
            <X className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
            <span className="relative z-10">{copy.exitButton}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
