import { Volume2, VolumeX } from 'lucide-react';
import type { Locale, UiCopy } from '../data/groundingTypes';
import { usePressPulse } from '../hooks/usePressPulse';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderBarProps {
  locale: Locale;
  copy: UiCopy;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onSelectLocale: (next: Locale) => void;
  onGoHome: () => void;
}

export function HeaderBar({
  locale,
  copy,
  musicEnabled,
  onToggleMusic,
  onSelectLocale,
  onGoHome,
}: HeaderBarProps) {
  const { pressedKey, triggerPress } = usePressPulse(280);

  return (
    <header className="w-full max-w-[min(100%,72rem)] mx-auto flex items-center justify-between gap-3">
      <button
        type="button"
        data-pressed={pressedKey === 'brand' ? 'true' : 'false'}
        onClick={() => {
          triggerPress('brand');
          onGoHome();
        }}
        className="liquid-btn-plain type-brand font-semibold text-[var(--theme-text)] hover:text-[var(--theme-accent)] transition-all duration-200 active:translate-y-[2px] active:scale-[0.96] px-[0.15em] py-[0.25em] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--theme-accent)]"
        style={{ textShadow: '0 0 18px rgba(var(--theme-accent-rgb), 0.48)' }}
      >
        {copy.brandTitle}
      </button>

      <div className="glass-topbar-dock flex items-center gap-[0.35rem] p-[0.28rem] shrink-0">
        <PWAInstallButton copy={copy} />

        <button
          type="button"
          data-pressed={pressedKey === 'music' ? 'true' : 'false'}
          aria-pressed={musicEnabled}
          aria-label={copy.musicToggleAria}
          onClick={() => {
            triggerPress('music');
            onToggleMusic();
          }}
          className="liquid-btn-glass type-meta inline-flex items-center gap-[0.4em] px-[0.75em] py-[0.44em] min-h-[2.3rem] rounded-full whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
          style={{
            color: musicEnabled ? 'var(--theme-text)' : 'var(--theme-text-soft)',
            opacity: musicEnabled ? 1 : 0.84,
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

        <div
          role="group"
          aria-label={copy.langSwitchAria}
          className="inline-flex items-center gap-[0.15rem] shrink-0"
        >
          {(['cs', 'en'] as const).map((lang) => {
            const active = locale === lang;
            return (
              <button
                key={lang}
                type="button"
                data-pressed={pressedKey === `lang-${lang}` ? 'true' : 'false'}
                aria-pressed={active}
                onClick={() => {
                  triggerPress(`lang-${lang}`);
                  onSelectLocale(lang);
                }}
                className="liquid-btn-glass relative z-10 type-meta font-semibold uppercase px-[0.62em] py-[0.35em] min-h-[2.3rem] min-w-[2.45rem] rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--theme-accent)]"
                style={{
                  color: active ? 'var(--theme-text)' : 'var(--theme-text-muted)',
                  borderColor: active
                    ? 'rgba(var(--theme-accent-rgb), 0.56)'
                    : 'rgba(var(--theme-accent-rgb), 0.14)',
                  boxShadow: active
                    ? 'inset 0 2px 5px rgba(0, 0, 0, 0.52), 0 0 14px -4px rgba(var(--theme-accent-rgb), 0.56)'
                    : 'none',
                  background: active
                    ? 'linear-gradient(160deg, rgba(2, 8, 18, 0.36), rgba(var(--theme-accent-rgb), 0.28))'
                    : 'transparent',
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
