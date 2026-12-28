import { RefreshCw } from 'lucide-react';
import type { UiCopy } from '../data/groundingTypes';
import { usePressPulse } from '../hooks/usePressPulse';

interface PWAUpdatePromptProps {
  copy: UiCopy;
  visible: boolean;
  onUpdate: () => void;
}

export function PWAUpdatePrompt({
  copy,
  visible,
  onUpdate,
}: PWAUpdatePromptProps) {
  const { pressedKey, triggerPress } = usePressPulse(280);

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      data-pressed={pressedKey === 'sw-update' ? 'true' : 'false'}
      aria-label={copy.swUpdatePromptText}
      onClick={() => {
        triggerPress('sw-update');
        onUpdate();
      }}
      className="calm-appear glass-cube-primary glass-cube-compact type-meta font-semibold inline-flex items-center justify-center gap-[0.4em] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
    >
      <RefreshCw className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
      <span className="relative z-10">{copy.swUpdateNowButton}</span>
    </button>
  );
}
