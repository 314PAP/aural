import { RotateCcw, X } from 'lucide-react';
import type { GroundingStepConfig, Locale, UiCopy } from '../data/groundingTypes';
import { usePressPulse } from '../hooks/usePressPulse';
import { MusicalKeysBar } from './MusicalKeysBar';

interface CompletionViewProps {
  locale: Locale;
  copy: UiCopy;
  activeNoteId: GroundingStepConfig['id'] | null;
  melodyNoteId: GroundingStepConfig['id'] | null;
  onPlayKey: (index: number) => void;
  onRestart: () => void;
  onExit: () => void;
}

export function CompletionView({
  locale,
  copy,
  activeNoteId,
  melodyNoteId,
  onPlayKey,
  onRestart,
  onExit,
}: CompletionViewProps) {
  const { pressedKey, triggerPress } = usePressPulse(280);

  return (
    <div className="calm-appear w-full max-w-[min(100%,42rem)] mx-auto flex flex-col items-center text-center gap-[clamp(0.95rem,2.2vh,1.5rem)]">
      <h1
        className="type-closing font-semibold max-w-[32ch]"
        style={{
          color: 'var(--theme-text)',
          textShadow: '0 0 28px rgba(var(--theme-accent-rgb), 0.34)',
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

      <div className="flex flex-wrap items-center justify-center gap-[clamp(0.7rem,2vw,1.15rem)]">
        <button
          type="button"
          data-pressed={pressedKey === 'restart' ? 'true' : 'false'}
          onClick={() => {
            triggerPress('restart');
            onRestart();
          }}
          className="glass-cube-primary type-body font-semibold inline-flex items-center gap-[0.5em] px-[1.85em] py-[0.76em] min-h-[2.95rem] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--theme-accent)]"
        >
          <RotateCcw className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
          <span className="relative z-10">{copy.restartButton}</span>
        </button>

        <button
          type="button"
          data-pressed={pressedKey === 'exit' ? 'true' : 'false'}
          onClick={() => {
            triggerPress('exit');
            onExit();
          }}
          className="glass-cube-btn type-body font-medium inline-flex items-center gap-[0.45em] px-[1.55em] py-[0.76em] min-h-[2.95rem] text-[var(--theme-text-soft)] hover:text-[var(--theme-text)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
        >
          <X className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
          <span className="relative z-10">{copy.exitButton}</span>
        </button>
      </div>
    </div>
  );
}
