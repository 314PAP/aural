import { ArrowRight, X } from 'lucide-react';
import type { Locale, UiCopy } from '../data/groundingTypes';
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
  return (
    <div className="calm-appear w-full max-w-[min(100%,46rem)] mx-auto flex flex-col items-center text-center gap-[clamp(1rem,2.4vh,1.6rem)]">
      <h1
        className="type-hero font-semibold text-[var(--theme-text)]"
        style={{ textShadow: '0 0 26px rgba(var(--theme-accent-rgb), 0.26)' }}
      >
        {copy.menuHeadline}
      </h1>

      <MusicalKeysBar
        locale={locale}
        activeStepId={null}
        groupAriaLabel={copy.orbsGroupAria}
        onPlayKey={onPlayKey}
      />

      <div className="flex flex-wrap items-center justify-center gap-[clamp(0.7rem,1.9vw,1.15rem)]">
        <button
          type="button"
          onClick={onStart}
          className="liquid-btn-primary type-body font-semibold inline-flex items-center gap-[0.5em] px-[2em] py-[0.8em] min-h-[3rem] rounded-full whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--theme-accent)]"
        >
          <span className="relative z-10">{copy.startButton}</span>
          <ArrowRight className="relative z-10 w-[1.05em] h-[1.05em] shrink-0" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onExit}
          className="liquid-btn-glass type-body font-medium inline-flex items-center gap-[0.45em] px-[1.55em] py-[0.8em] min-h-[3rem] rounded-full text-[var(--theme-text-soft)] hover:text-[var(--theme-text)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
        >
          <X className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
          <span className="relative z-10">{copy.exitButton}</span>
        </button>
      </div>
    </div>
  );
}
