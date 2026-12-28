import { useAppUpdates } from '../hooks/useAppUpdates';
import type { UiCopy } from '../data/groundingTypes';
import { PWAUpdatePrompt } from './PWAUpdatePrompt';

const PIPAP_FACEBOOK_URL = 'https://www.facebook.com/pipap.tvorba';

interface PipapFooterProps {
  copy: UiCopy;
}

export function PipapFooter({ copy }: PipapFooterProps) {
  const { needRefresh, applyUpdate, dismissRefresh } = useAppUpdates();

  return (
    <>
      <footer className="w-full mx-auto pt-[min(0.8dvh,0.45rem)] flex items-center justify-center shrink-0">
        <a
          href={PIPAP_FACEBOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.footerLinkAria}
          className="pipap-dev-neon whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--theme-accent)]"
        >
          <span className="pipap-dev-neon-text">{copy.footerLinkLabel}</span>
        </a>
      </footer>

      <PWAUpdatePrompt
        copy={copy}
        visible={needRefresh}
        onUpdate={() => {
          void applyUpdate();
        }}
        onDismiss={dismissRefresh}
      />
    </>
  );
}
