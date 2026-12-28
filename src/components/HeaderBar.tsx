import { LayoutGrid, Volume2, VolumeX } from 'lucide-react';
import type { Locale, UiCopy, ViewMode } from '../data/groundingTypes';

interface HeaderBarProps {
  locale: Locale;
  copy: UiCopy;
  view: ViewMode;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onSelectLocale: (next: Locale) => void;
  onGoHome: () => void;
}

export function HeaderBar({
  locale,
  copy,
  view,
  musicEnabled,
  onToggleMusic,
  onSelectLocale,
  onGoHome,
}: HeaderBarProps) {
  return (
    <header className="w-full max-w-[min(100%,72rem)] mx-auto flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={onGoHome}
        className="type-brand font-semibold text-[var(--theme-text)] hover:text-[var(--theme-accent)] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--theme-accent)] rounded-sm"
        style={{ textShadow: '0 0 18px rgba(var(--theme-accent-rgb), 0.35)' }}
      >
        {copy.brandTitle}
      </button>

      <div className="flex items-center gap-[clamp(0.35rem,1vw,0.75rem)] shrink-0">
        <button
          type="button"
          aria-pressed={musicEnabled}
          aria-label={copy.musicToggleAria}
          onClick={onToggleMusic}
          className="liquid-btn-glass type-meta inline-flex items-center gap-[0.4em] px-[0.78em] py-[0.5em] min-h-[2.6rem] rounded-full whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
          style={{
            color: musicEnabled ? 'var(--theme-text)' : 'var(--theme-text-muted)',
          }}
        >
          {musicEnabled ? (
            <Volume2 className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
          ) : (
            <VolumeX className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
          )}
          <span className="relative z-10 hidden sm:inline">
            {musicEnabled ? copy.musicOnLabel : copy.musicOffLabel}
          </span>
        </button>

        {view !== 'menu' && (
          <button
            type="button"
            onClick={onGoHome}
            aria-label={copy.cardsButton}
            className="liquid-btn-glass type-meta inline-flex items-center gap-[0.4em] px-[0.78em] py-[0.5em] min-h-[2.6rem] rounded-full text-[var(--theme-text-soft)] hover:text-[var(--theme-text)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
          >
            <LayoutGrid className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
            <span className="relative z-10 hidden sm:inline">{copy.cardsButton}</span>
          </button>
        )}

        <div
          role="group"
          aria-label={copy.langSwitchAria}
          className="liquid-btn-glass inline-flex items-center p-[0.2em] rounded-full shrink-0"
        >
          {(['cs', 'en'] as const).map((lang) => {
            const active = locale === lang;
            return (
              <button
                key={lang}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectLocale(lang)}
                className="relative z-10 type-meta font-semibold uppercase px-[0.65em] py-[0.35em] min-h-[2.15rem] min-w-[2.4rem] rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-accent)]"
                style={{
                  color: active ? 'var(--theme-text)' : 'var(--theme-text-muted)',
                  background: active
                    ? 'linear-gradient(145deg, rgba(var(--theme-accent-rgb), 0.3), rgba(var(--theme-accent-rgb), 0.14))'
                    : 'transparent',
                  boxShadow: active
                    ? 'inset 0 1px 0 rgba(var(--theme-accent-rgb), 0.5)'
                    : 'none',
                }}
              >
                {lang.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
