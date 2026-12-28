import type { UiCopy } from '../data/groundingTypes';

const PIPAP_FACEBOOK_URL = 'https://www.facebook.com/pipap.tvorba';

interface PipapFooterProps {
  copy: UiCopy;
}

export function PipapFooter({ copy }: PipapFooterProps) {
  return (
    <footer className="w-full mx-auto pt-[clamp(0.45rem,1.2vh,0.85rem)] flex items-center justify-center">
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
  );
}
