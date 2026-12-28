import { LayoutGrid, RotateCcw } from 'lucide-react';
import type { GroundingStepConfig, Locale, UiCopy } from '../data/groundingTypes';
import { MusicalKeysBar } from './MusicalKeysBar';

interface CompletionViewProps {
  locale: Locale;
  copy: UiCopy;
  activeNoteId: GroundingStepConfig['id'] | null;
  melodyNoteId: GroundingStepConfig['id'] | null;
  onPlayKey: (index: number) => void;
  onRestart: () => void;
  onGoHome: () => void;
}

export function CompletionView({
  locale,
  copy,
  activeNoteId,
  melodyNoteId,
  onPlayKey,
  onRestart,
  onGoHome,
}: CompletionViewProps) {
  return (
    <div className="calm-appear w-full max-w-[min(100%,46rem)] mx-auto flex flex-col items-center text-center gap-[clamp(1rem,2.4vh,1.55rem)]">
      <h1
        className="type-closing font-semibold max-w-[32ch]"
        style={{
          color: 'var(--theme-text)',
          textShadow: '0 0 28px rgba(var(--theme-accent-rgb), 0.3)',
        }}
      >
        {copy.completionSentence}
      </h1>

      <MusicalKeysBar
        locale={locale}
        activeStepId={activeNoteId}
        melodyStepId={melodyNoteId}
        groupAriaLabel={copy.orbsGroupAria}
        onPlayKey={onPlayKey}
      />

      <div className="flex flex-wrap items-center justify-center gap-[clamp(0.7rem,1.7vw,1.1rem)]">
        <button
          type="button"
          onClick={onRestart}
          className="liquid-btn-primary type-body font-semibold inline-flex items-center gap-[0.5em] px-[1.75em] py-[0.76em] min-h-[2.95rem] rounded-full whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--theme-accent)]"
        >
          <RotateCcw className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
          <span className="relative z-10">{copy.restartButton}</span>
        </button>

        <button
          type="button"
          onClick={onGoHome}
          className="liquid-btn-glass type-body font-medium inline-flex items-center gap-[0.5em] px-[1.4em] py-[0.76em] min-h-[2.95rem] rounded-full text-[var(--theme-text-soft)] hover:text-[var(--theme-text)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
        >
          <LayoutGrid className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
          <span className="relative z-10">{copy.cardsButton}</span>
        </button>
      </div>
    </div>
  );
}
