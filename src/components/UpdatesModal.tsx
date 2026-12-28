import { RefreshCw, X } from 'lucide-react';
import { useEffect } from 'react';
import type { Locale, UiCopy } from '../data/groundingTypes';
import { APP_RELEASES, APP_VERSION } from '../data/releaseNotes';
import type { UpdateCheckStatus } from '../hooks/useAppUpdates';
import { usePressPulse } from '../hooks/usePressPulse';

interface UpdatesModalProps {
  locale: Locale;
  copy: UiCopy;
  needRefresh: boolean;
  updateStatus: UpdateCheckStatus;
  onCheckUpdates: () => void;
  onApplyUpdate: () => void;
  onClose: () => void;
}

export function UpdatesModal({
  locale,
  copy,
  needRefresh,
  updateStatus,
  onCheckUpdates,
  onApplyUpdate,
  onClose,
}: UpdatesModalProps) {
  const { pressedKey, triggerPress } = usePressPulse(280);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const statusText =
    needRefresh || updateStatus === 'available'
      ? copy.updatesAvailableInline
      : updateStatus === 'checking'
        ? copy.updatesChecking
        : updateStatus === 'latest'
          ? copy.updatesUpToDate
          : copy.updatesSubtitle;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.updatesTitle}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-[min(3.5vw,1.25rem)] bg-[#02060d]/72"
    >
      <div className="glass-sheet-dialog calm-appear w-full max-w-[min(94vw,32rem)] rounded-2xl p-[clamp(16px,4vw,28px)] flex flex-col gap-[min(2.6dvh,1.1rem)]">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2
              className="type-step-sentence font-semibold text-[var(--theme-text)]"
              style={{ textShadow: '0 0 22px rgba(var(--theme-accent-rgb), 0.3)' }}
            >
              {copy.updatesTitle}
            </h2>
            <p className="type-meta text-[var(--theme-text-soft)] mt-1">
              {copy.updatesVersionLabel}: v{APP_VERSION} · {statusText}
            </p>
          </div>

          <button
            type="button"
            data-pressed={pressedKey === 'updates-x' ? 'true' : 'false'}
            aria-label={copy.updatesClose}
            onClick={() => {
              triggerPress('updates-x');
              onClose();
            }}
            className="glass-cube-btn glass-cube-header type-meta inline-flex items-center justify-center text-[var(--theme-text-soft)] hover:text-[var(--theme-text)] shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
          >
            <X className="relative z-10 w-[1.1em] h-[1.1em]" aria-hidden="true" />
          </button>
        </div>

        <ul className="flex flex-col gap-[min(2dvh,0.85rem)] text-left border-y border-[rgba(var(--theme-accent-rgb),0.22)] py-[min(2.2dvh,0.95rem)]">
          {APP_RELEASES.map((release) => (
            <li key={release.version} className="flex flex-col gap-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="type-body font-semibold text-[var(--theme-text)]">
                  v{release.version} · {release.title[locale]}
                </span>
                <span className="type-meta text-[var(--theme-text-muted)] tabular-nums">
                  {release.date}
                </span>
              </div>
              <ul className="flex flex-col gap-1 pl-3 text-[var(--theme-text-soft)] type-meta">
                {release.items[locale].map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-[min(2.4vw,0.75rem)]">
          {needRefresh ? (
            <button
              type="button"
              data-pressed={pressedKey === 'updates-apply' ? 'true' : 'false'}
              onClick={() => {
                triggerPress('updates-apply');
                onApplyUpdate();
              }}
              className="glass-cube-primary glass-cube-action type-meta font-semibold inline-flex items-center justify-center gap-[0.45em] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
            >
              <RefreshCw className="relative z-10 w-[1.05em] h-[1.05em]" aria-hidden="true" />
              <span className="relative z-10">{copy.updatesInstallNow}</span>
            </button>
          ) : (
            <button
              type="button"
              data-pressed={pressedKey === 'updates-check' ? 'true' : 'false'}
              onClick={() => {
                triggerPress('updates-check');
                onCheckUpdates();
              }}
              className="glass-cube-btn glass-cube-action type-meta font-medium inline-flex items-center justify-center gap-[0.45em] text-[var(--theme-text-soft)] hover:text-[var(--theme-text)] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
            >
              <RefreshCw className="relative z-10 w-[1.05em] h-[1.05em]" aria-hidden="true" />
              <span className="relative z-10">{copy.updatesCheckButton}</span>
            </button>
          )}

          <button
            type="button"
            data-pressed={pressedKey === 'updates-close' ? 'true' : 'false'}
            onClick={() => {
              triggerPress('updates-close');
              onClose();
            }}
            className="glass-cube-primary glass-cube-action type-meta font-semibold inline-flex items-center justify-center whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
          >
            <span className="relative z-10">{copy.updatesClose}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
