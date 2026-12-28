import { ArrowRight } from 'lucide-react';
import type { Locale, UiCopy } from '../data/groundingTypes';
import { MusicalKeysBar } from './MusicalKeysBar';

interface StepMenuGridProps {
  locale: Locale;
  copy: UiCopy;
  onStart: () => void;
  onPlayKey: (index: number) => void;
}

export function StepMenuGrid({
  locale,
  copy,
  onStart,
  onPlayKey,
}: StepMenuGridProps) {
  return (
    <div className="calm-appear w-full max-w-[min(100%,46rem)] mx-auto flex flex-col items-center text-center gap-[clamp(1rem,2.4vh,1.6rem)]">
      <h1
        className="type-hero font-semibold text-[var(--theme-text)]"
        style={{ textShadow: '0 0 28px rgba(var(--theme-accent-rgb), 0.28)' }}
      >
        {copy.menuHeadline}
      </h1>

      <MusicalKeysBar
        locale={locale}
        activeStepId={null}
        groupAriaLabel={copy.orbsGroupAria}
        onPlayKey={onPlayKey}
      />

      <button
        type="button"
        onClick={onStart}
        className="liquid-btn-primary type-body font-semibold inline-flex items-center gap-[0.55em] px-[2.2em] py-[0.82em] min-h-[3.05rem] rounded-full whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--theme-accent)]"
      >
        <span className="relative z-10">{copy.startButton}</span>
        <ArrowRight className="relative z-10 w-[1.05em] h-[1.05em] shrink-0" aria-hidden="true" />
      </button>
    </div>
  );
}
