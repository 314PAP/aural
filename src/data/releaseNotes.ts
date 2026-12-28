import type { Locale } from './groundingTypes';

export const APP_VERSION = '1.4.0';

export interface ReleaseEntry {
  version: string;
  date: string;
  title: Record<Locale, string>;
  items: Record<Locale, readonly string[]>;
}

export const APP_RELEASES: readonly ReleaseEntry[] = [
  {
    version: '1.4.0',
    date: '2026-12-28',
    title: {
      cs: 'Responzivita, aktualizace PWA a rozcestník',
      en: 'Responsiveness, PWA updates & creator hub',
    },
    items: {
      cs: [
        'Poměrové rozvržení pro mobily na výšku i na šířku (včetně Samsung Galaxy S24 Ultra), tablety i počítače.',
        'Detekce nové verze aplikace přes service worker s přehlednou nabídkou aktualizace a přehledem novinek.',
        'Viditelný odkaz na rozcestník dalších aplikací a her PIPAP.',
      ],
      en: [
        'Proportional layout across portrait and landscape phones, tablets, and desktops.',
        'Service worker update detection with a clear update prompt and release notes view.',
        'Visible link to the PIPAP creator hub of apps and games.',
      ],
    },
  },
  {
    version: '1.3.0',
    date: '2026-12-27',
    title: {
      cs: 'AURAL pod jednou skleněnou deskou',
      en: 'AURAL beneath one unified glass pane',
    },
    items: {
      cs: [
        'Přejmenování na AURAL s pětibarevným ozdobným logem v pěti odstínech kroků.',
        'Skleněné kostky přímo v desce s jemným krystalovým rytím a zamačknutím dovnitř.',
      ],
      en: [
        'Renamed to AURAL with a five-color decorative wordmark.',
        'Rounded translucent glass cube keys embedded directly into the glass pane.',
      ],
    },
  },
  {
    version: '1.2.0',
    date: '2026-12-26',
    title: {
      cs: 'Instalace PWA a syté mandaly',
      en: 'Installable PWA & rich mandalas',
    },
    items: {
      cs: [
        'Instalace na plochu telefonu i počítače a podpora offline režimu.',
        'Víceodstínové mandaly bez ostré bílé a klidná hudba s pentatonickými tóny a závěrečnou melodií.',
      ],
      en: [
        'Home screen installation and offline PWA support.',
        'Multi-shade mandalas without harsh white areas, ambient music, pentatonic notes, and closing melody.',
      ],
    },
  },
];
