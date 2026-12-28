import { ArrowLeft } from 'lucide-react';
import type { UiCopy } from '../data/groundingTypes';
import { usePressPulse } from '../hooks/usePressPulse';

interface ExitOverlayProps {
  copy: UiCopy;
  onReturn: () => void;
}

export function ExitOverlay({ copy, onReturn }: ExitOverlayProps) {
  const { pressedKey, triggerPress } = usePressPulse(280);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.exitTitle}
      className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-[#02060d]/72"
    >
      <div className="glass-sheet-dialog calm-appear w-full max-w-[min(92vw,26rem)] rounded-2xl p-[clamp(1.4rem,4.5vw,2rem)] flex flex-col items-center text-center gap-4">
        <h2
          className="type-closing font-semibold text-[var(--theme-text)]"
          style={{ textShadow: '0 0 24px rgba(var(--theme-accent-rgb), 0.3)' }}
        >
          {copy.exitTitle}
        </h2>
        <p className="type-body text-[var(--theme-text-soft)] max-w-[30ch]">
          {copy.exitHint}
        </p>
        <button
          type="button"
          data-pressed={pressedKey === 'return' ? 'true' : 'false'}
          onClick={() => {
            triggerPress('return');
            onReturn();
          }}
          className="glass-cube-primary type-body font-semibold inline-flex items-center gap-[0.45em] px-[1.65em] py-[0.74em] min-h-[2.9rem] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
        >
          <ArrowLeft className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
          <span className="relative z-10">{copy.returnButton}</span>
        </button>
      </div>
    </div>
  );
}
