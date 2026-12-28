import type {
  GroundingStepConfig,
  Locale,
  MandalaConfig,
  MandalaStateId,
  StepPalette,
  UiCopy,
} from './groundingTypes';

export const MENU_PALETTE: StepPalette = {
  deepBg: '#03131b',
  midBg: '#072230',
  glowBg: 'rgba(56, 224, 248, 0.22)',
  accentHex: '#43e3f7',
  accentRgb: '67, 227, 247',
  textPrimary: '#9ceeff',
  textSecondary: '#66cde3',
  textMuted: '#3e8da3',
  inkOnAccent: '#031c24',
  orbLight: '#a9f4ff',
  orbCore: '#25bdd6',
  orbShadow: '#063d4d',
};

export const COMPLETE_PALETTE: StepPalette = {
  deepBg: '#171004',
  midBg: '#291c07',
  glowBg: 'rgba(245, 198, 98, 0.24)',
  accentHex: '#f5c76e',
  accentRgb: '245, 199, 110',
  textPrimary: '#ffe1a6',
  textSecondary: '#e3b566',
  textMuted: '#a67d3d',
  inkOnAccent: '#261703',
  orbLight: '#ffebc2',
  orbCore: '#d99e3f',
  orbShadow: '#4d3105',
};

export const MENU_MANDALA: MandalaConfig = {
  petals: 12,
  rings: 4,
  innerRadiusRatio: 0.22,
  outerRadiusRatio: 0.44,
  curvature: 0.56,
  spinSpeed: 0.042,
  primaryRgb: [67, 227, 247],
  secondaryRgb: [28, 138, 178],
  highlightRgb: [164, 242, 255],
};

export const COMPLETE_MANDALA: MandalaConfig = {
  petals: 12,
  rings: 5,
  innerRadiusRatio: 0.2,
  outerRadiusRatio: 0.45,
  curvature: 0.68,
  spinSpeed: 0.032,
  primaryRgb: [245, 199, 110],
  secondaryRgb: [199, 128, 42],
  highlightRgb: [255, 229, 168],
};

export const GROUNDING_STEPS: readonly GroundingStepConfig[] = [
  {
    id: 'see',
    count: 5,
    shortLabel: { cs: 'Vidím', en: 'See' },
    sentence: { cs: '5 věcí, které vidíš', en: '5 things you see' },
    toneHz: 523.25,
    palette: {
      deepBg: '#031520',
      midBg: '#062638',
      glowBg: 'rgba(56, 228, 255, 0.28)',
      accentHex: '#3ce6ff',
      accentRgb: '60, 230, 255',
      textPrimary: '#a6f3ff',
      textSecondary: '#6bd8ed',
      textMuted: '#3f95ab',
      inkOnAccent: '#031b24',
      orbLight: '#bdf6ff',
      orbCore: '#1ab8d9',
      orbShadow: '#053a4d',
    },
    mandala: {
      petals: 10,
      rings: 4,
      innerRadiusRatio: 0.22,
      outerRadiusRatio: 0.45,
      curvature: 0.42,
      spinSpeed: 0.052,
      primaryRgb: [60, 230, 255],
      secondaryRgb: [22, 134, 184],
      highlightRgb: [168, 244, 255],
    },
  },
  {
    id: 'touch',
    count: 4,
    shortLabel: { cs: 'Hmat', en: 'Touch' },
    sentence: { cs: '4 věci, které cítíš', en: '4 things you feel' },
    toneHz: 440.0,
    palette: {
      deepBg: '#031712',
      midBg: '#072a20',
      glowBg: 'rgba(62, 238, 174, 0.26)',
      accentHex: '#42f0b0',
      accentRgb: '66, 240, 176',
      textPrimary: '#a8f7d9',
      textSecondary: '#6adbae',
      textMuted: '#3e9975',
      inkOnAccent: '#032117',
      orbLight: '#c4fce7',
      orbCore: '#1fc488',
      orbShadow: '#05422d',
    },
    mandala: {
      petals: 8,
      rings: 4,
      innerRadiusRatio: 0.24,
      outerRadiusRatio: 0.44,
      curvature: 0.74,
      spinSpeed: 0.04,
      primaryRgb: [66, 240, 176],
      secondaryRgb: [22, 148, 108],
      highlightRgb: [173, 250, 220],
    },
  },
  {
    id: 'hear',
    count: 3,
    shortLabel: { cs: 'Slyším', en: 'Hear' },
    sentence: { cs: '3 věci, které slyšíš', en: '3 things you hear' },
    toneHz: 392.0,
    palette: {
      deepBg: '#0d081d',
      midBg: '#1b1138',
      glowBg: 'rgba(167, 132, 252, 0.28)',
      accentHex: '#b28cff',
      accentRgb: '178, 140, 255',
      textPrimary: '#dcd0ff',
      textSecondary: '#b79cf7',
      textMuted: '#7a61bd',
      inkOnAccent: '#160b30',
      orbLight: '#e5dcff',
      orbCore: '#8354eb',
      orbShadow: '#2b155e',
    },
    mandala: {
      petals: 6,
      rings: 4,
      innerRadiusRatio: 0.2,
      outerRadiusRatio: 0.44,
      curvature: 0.62,
      spinSpeed: 0.046,
      primaryRgb: [178, 140, 255],
      secondaryRgb: [108, 72, 198],
      highlightRgb: [222, 210, 255],
    },
  },
  {
    id: 'smell',
    count: 2,
    shortLabel: { cs: 'Čichám', en: 'Smell' },
    sentence: { cs: '2 věci, které voní', en: '2 things you smell' },
    toneHz: 329.63,
    palette: {
      deepBg: '#1a0f04',
      midBg: '#2e1a07',
      glowBg: 'rgba(247, 174, 72, 0.28)',
      accentHex: '#f7b254',
      accentRgb: '247, 178, 84',
      textPrimary: '#ffe0ad',
      textSecondary: '#eba954',
      textMuted: '#ab7430',
      inkOnAccent: '#261503',
      orbLight: '#ffe9c4',
      orbCore: '#d68224',
      orbShadow: '#4f2a04',
    },
    mandala: {
      petals: 8,
      rings: 4,
      innerRadiusRatio: 0.19,
      outerRadiusRatio: 0.42,
      curvature: 0.88,
      spinSpeed: 0.036,
      primaryRgb: [247, 178, 84],
      secondaryRgb: [194, 102, 32],
      highlightRgb: [255, 226, 176],
    },
  },
  {
    id: 'taste',
    count: 1,
    shortLabel: { cs: 'Chutnám', en: 'Taste' },
    sentence: { cs: '1 věc, kterou chutnáš', en: '1 thing you taste' },
    toneHz: 261.63,
    palette: {
      deepBg: '#1b0710',
      midBg: '#300c1d',
      glowBg: 'rgba(244, 122, 160, 0.28)',
      accentHex: '#f584a8',
      accentRgb: '245, 132, 168',
      textPrimary: '#ffc9d9',
      textSecondary: '#eb8eab',
      textMuted: '#ad5874',
      inkOnAccent: '#290816',
      orbLight: '#ffd9e5',
      orbCore: '#d14b78',
      orbShadow: '#4f1027',
    },
    mandala: {
      petals: 5,
      rings: 3,
      innerRadiusRatio: 0.23,
      outerRadiusRatio: 0.41,
      curvature: 0.82,
      spinSpeed: 0.03,
      primaryRgb: [245, 132, 168],
      secondaryRgb: [176, 56, 98],
      highlightRgb: [255, 206, 222],
    },
  },
];

export function getPaletteForState(stateId: MandalaStateId): StepPalette {
  if (stateId === 'menu') {
    return MENU_PALETTE;
  }
  if (stateId === 'complete') {
    return COMPLETE_PALETTE;
  }
  const found = GROUNDING_STEPS.find((step) => step.id === stateId);
  return found ? found.palette : MENU_PALETTE;
}

export function getMandalaConfigForState(stateId: MandalaStateId): MandalaConfig {
  if (stateId === 'menu') {
    return MENU_MANDALA;
  }
  if (stateId === 'complete') {
    return COMPLETE_MANDALA;
  }
  const found = GROUNDING_STEPS.find((step) => step.id === stateId);
  return found ? found.mandala : MENU_MANDALA;
}

export const UI_COPY: Record<Locale, UiCopy> = {
  cs: {
    brandTitle: '5-4-3-2-1',
    menuHeadline: 'Zpomal. Jsi tady.',
    startButton: 'Začít',
    cardsButton: 'Karty',
    backButton: 'Zpět',
    nextButton: 'Další',
    finishButton: 'Dokončit',
    restartButton: 'Znovu',
    musicOnLabel: 'Hudba',
    musicOffLabel: 'Ticho',
    musicToggleAria: 'Zapnout nebo vypnout klidnou hudbu',
    tapMandalaAria: 'Klepnutím přejdi na další krok',
    orbsGroupAria: 'Hudební tlačítka',
    langSwitchAria: 'Přepnout jazyk',
    completionSentence: 'Stačí tento klidný nádech. Jsi v bezpečí.',
    footerLinkLabel: 'PIPAP : DEV',
    footerLinkAria: 'Otevřít odkaz PIPAP : DEV',
  },
  en: {
    brandTitle: '5-4-3-2-1',
    menuHeadline: 'Slow down. Be here.',
    startButton: 'Begin',
    cardsButton: 'Cards',
    backButton: 'Back',
    nextButton: 'Next',
    finishButton: 'Finish',
    restartButton: 'Again',
    musicOnLabel: 'Music',
    musicOffLabel: 'Muted',
    musicToggleAria: 'Toggle calm music',
    tapMandalaAria: 'Tap to move to the next step',
    orbsGroupAria: 'Musical orbs',
    langSwitchAria: 'Switch language',
    completionSentence: 'This quiet breath is enough. You are safe.',
    footerLinkLabel: 'PIPAP : DEV',
    footerLinkAria: 'Open PIPAP : DEV link',
  },
};
