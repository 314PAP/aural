import { useState } from 'react';
import type { Locale, UiCopy } from '../data/groundingTypes';
import { APP_VERSION } from '../data/releaseNotes';
import { useAppUpdates } from '../hooks/useAppUpdates';
import { PWAUpdatePrompt } from './PWAUpdatePrompt';
import { UpdatesModal } from './UpdatesModal';

const PIPAP_FACEBOOK_URL = 'https://www.facebook.com/pipap.tvorba';
const PIPAP_HUB_URL = 'https://314pap.github.io/pipap-tvorba/';

interface PipapFooterProps {
  locale: Locale;
  copy: UiCopy;
}

export function PipapFooter({ locale, copy }: PipapFooterProps) {
  const [showUpdates, setShowUpdates] = useState(false);
  const {
    needRefresh,
    updateStatus,
    applyUpdate,
    dismissRefresh,
    checkForUpdates,
  } = useAppUpdates();

  return (
    <>
      <footer className="w-full mx-auto pt-[min(0.8dvh,0.45rem)] flex flex-wrap items-center justify-center gap-x-[min(1.8vw,0.65rem)] gap-y-1 shrink-0">
        <a
          href={PIPAP_FACEBOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.footerLinkAria}
          className="pipap-dev-neon whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--theme-accent)]"
        >
          <span className="pipap-dev-neon-text">{copy.footerLinkLabel}</span>
        </a>

        <span aria-hidden="true" className="type-meta opacity-45 text-[var(--theme-text-muted)]">
          ·
        </span>

        <a
          href={PIPAP_HUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.hubLinkAria}
          className="footer-sub-link type-meta font-medium whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--theme-accent)]"
        >
          {copy.hubLinkLabel}
        </a>

        <span aria-hidden="true" className="type-meta opacity-45 text-[var(--theme-text-muted)]">
          ·
        </span>

        <button
          type="button"
          onClick={() => setShowUpdates(true)}
          aria-label={copy.updatesButtonAria}
          className="footer-sub-link type-meta font-medium tabular-nums whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--theme-accent)]"
        >
          v{APP_VERSION} · {copy.updatesButtonLabel}
        </button>
      </footer>

      <PWAUpdatePrompt
        copy={copy}
        visible={needRefresh && !showUpdates}
        onUpdate={() => {
          void applyUpdate();
        }}
        onDismiss={dismissRefresh}
      />

      {showUpdates && (
        <UpdatesModal
          locale={locale}
          copy={copy}
          needRefresh={needRefresh}
          updateStatus={updateStatus}
          onCheckUpdates={() => {
            void checkForUpdates();
          }}
          onApplyUpdate={() => {
            void applyUpdate();
          }}
          onClose={() => setShowUpdates(false)}
        />
      )}
    </>
  );
}
