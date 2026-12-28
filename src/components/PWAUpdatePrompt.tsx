import { RefreshCw, X } from 'lucide-react';
import type { UiCopy } from '../data/groundingTypes';
import { usePressPulse } from '../hooks/usePressPulse';

interface PWAUpdatePromptProps {
  copy: UiCopy;
  visible: boolean;
  onUpdate: () => void;
  onDismiss: () => void;
}

export function PWAUpdatePrompt({
  copy,
  visible,
  onUpdate,
  onDismiss,
}: PWAUpdatePromptProps) {
  const { pressedKey, triggerPress } = usePressPulse(280);

  if (!visible) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed left-1/2 -translate-x-1/2 z-40 w-[min(92vw,31rem)] bottom-[max(clamp(12px,2.8dvh,22px),env(safe-area-inset-bottom))]"
    >
      <div className="glass-sheet-dialog calm-appear rounded-2xl px-[min(4vw,1.1rem)] py-[min(2.6vw,0.85rem)] flex flex-wrap items-center justify-between gap-[min(2.4vw,0.75rem)]">
        <p className="type-meta font-medium text-[var(--theme-text)] min-w-0 flex-1">
          {copy.swUpdatePromptText}
        </p>

        <div className="flex items-center gap-[min(1.6vw,0.45rem)] shrink-0">
          <button
            type="button"
            data-pressed={pressedKey === 'sw-update' ? 'true' : 'false'}
            onClick={() => {
              triggerPress('sw-update');
              onUpdate();
            }}
            className="glass-cube-primary glass-cube-header type-meta font-semibold inline-flex items-center justify-center gap-[0.38em] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
          >
            <RefreshCw className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
            <span className="relative z-10">{copy.swUpdateNowButton}</span>
          </button>

          <button
            type="button"
            data-pressed={pressedKey === 'sw-later' ? 'true' : 'false'}
            onClick={() => {
              triggerPress('sw-later');
              onDismiss();
            }}
            aria-label={copy.swUpdateLaterButton}
            className="glass-cube-btn glass-cube-header type-meta inline-flex items-center justify-center gap-[0.3em] text-[var(--theme-text-soft)] hover:text-[var(--theme-text)] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
          >
            <X className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
            <span className="relative z-10 hidden sm:inline">{copy.swUpdateLaterButton}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
