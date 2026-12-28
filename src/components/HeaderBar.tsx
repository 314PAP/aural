import { Volume2, VolumeX } from 'lucide-react';
import { GROUNDING_STEPS } from '../data/groundingSteps';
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
  const letters = Array.from(copy.brandTitle);

  return (
    <header className="w-full max-w-[min(100%,72rem)] mx-auto flex items-center justify-between gap-3">
      <button
        type="button"
        data-pressed={pressedKey === 'brand' ? 'true' : 'false'}
        onClick={() => {
          triggerPress('brand');
          onGoHome();
        }}
        aria-label={copy.brandTitle}
        className="type-brand font-bold transition-transform duration-150 active:translate-y-[2px] active:scale-[0.96] px-[0.1em] py-[0.18em] whitespace-nowrap shrink-0 cursor-pointer bg-transparent border-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--theme-accent)]"
      >
        {letters.map((char, index) => {
          const palette = GROUNDING_STEPS[index % GROUNDING_STEPS.length].palette;
          return (
            <span
              key={`${char}-${index}`}
              style={{
                color: palette.orbLight,
                textShadow: `0 0 18px rgba(${palette.accentRgb}, 0.72), 0 0 6px rgba(${palette.accentRgb}, 0.45)`,
              }}
            >
              {char}
            </span>
          );
        })}
      </button>

      <div className="flex items-center gap-[0.48rem] shrink-0">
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
          className="glass-cube-btn type-meta inline-flex items-center justify-center gap-[0.42em] px-[0.82em] py-[0.46em] min-h-[2.55rem] min-w-[2.55rem] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
          style={{
            color: musicEnabled ? 'var(--theme-text)' : 'var(--theme-text-soft)',
            opacity: musicEnabled ? 1 : 0.88,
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
          className="inline-flex items-center gap-[0.38rem] shrink-0"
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
                className={`${active ? 'glass-cube-primary' : 'glass-cube-btn'} relative z-10 type-meta font-semibold uppercase inline-flex items-center justify-center px-[0.72em] py-[0.4em] min-h-[2.55rem] min-w-[2.6rem] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]`}
                style={{
                  color: active ? 'var(--theme-text)' : 'var(--theme-text-soft)',
                  opacity: active ? 1 : 0.86,
                }}
              >
                <span className="relative z-10">{lang.toUpperCase()}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
