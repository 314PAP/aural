import { Download } from 'lucide-react';
import { useState } from 'react';
import type { UiCopy } from '../data/groundingTypes';
import { usePressPulse } from '../hooks/usePressPulse';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  copy: UiCopy;
}

export function PWAInstallButton({ copy }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const { pressedKey, triggerPress } = usePressPulse(280);

  if (isInstalled || (!isInstallable && !isIOS)) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        data-pressed={pressedKey === 'install' ? 'true' : 'false'}
        onClick={() => {
          triggerPress('install');
          void install();
        }}
        aria-label={copy.installAria}
        className="glass-cube-btn type-meta inline-flex items-center justify-center gap-[0.4em] px-[0.78em] py-[0.44em] min-h-[2.5rem] min-w-[2.5rem] text-[var(--theme-text)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
      >
        <Download className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
        <span className="relative z-10 hidden sm:inline">{copy.installLabel}</span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        data-pressed={pressedKey === 'install-ios' ? 'true' : 'false'}
        onClick={() => {
          triggerPress('install-ios');
          setShowIOSGuide(true);
        }}
        aria-label={copy.installAria}
        className="glass-cube-btn type-meta inline-flex items-center justify-center gap-[0.4em] px-[0.78em] py-[0.44em] min-h-[2.5rem] min-w-[2.5rem] text-[var(--theme-text)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
      >
        <Download className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
        <span className="relative z-10 hidden sm:inline">{copy.installLabel}</span>
      </button>

      {showIOSGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={copy.iosInstallTitle}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#02060d]/70"
        >
          <div className="glass-sheet-dialog calm-appear w-full max-w-[min(92vw,24rem)] rounded-2xl p-[clamp(1.25rem,4vw,1.8rem)] flex flex-col gap-4 text-center">
            <h2 className="type-step-sentence text-[1.2rem] font-semibold text-[var(--theme-text)]">
              {copy.iosInstallTitle}
            </h2>
            <p className="type-body text-[var(--theme-text-soft)] flex flex-col gap-2">
              <span>{copy.iosInstallStep1}</span>
              <span>{copy.iosInstallStep2}</span>
            </p>
            <button
              type="button"
              data-pressed={pressedKey === 'ios-close' ? 'true' : 'false'}
              onClick={() => {
                triggerPress('ios-close');
                setShowIOSGuide(false);
              }}
              className="glass-cube-primary type-body font-semibold inline-flex items-center justify-center px-[1.6em] py-[0.68em] min-h-[2.85rem] cursor-pointer"
            >
              <span className="relative z-10">{copy.iosInstallClose}</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
