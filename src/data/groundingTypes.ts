export type Locale = 'cs' | 'en';

export type SenseId = 'see' | 'touch' | 'hear' | 'smell' | 'taste';

export type MandalaStateId = SenseId | 'menu' | 'complete';

export type ViewMode = 'menu' | 'step' | 'complete';

export interface LocalizedText {
  cs: string;
  en: string;
}

export interface StepPalette {
  deepBg: string;
  midBg: string;
  glowBg: string;
  accentHex: string;
  accentRgb: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  inkOnAccent: string;
  orbLight: string;
  orbCore: string;
  orbShadow: string;
}

export interface MandalaConfig {
  petals: number;
  rings: number;
  innerRadiusRatio: number;
  outerRadiusRatio: number;
  curvature: number;
  spinSpeed: number;
  primaryRgb: [number, number, number];
  secondaryRgb: [number, number, number];
  accentAltRgb: [number, number, number];
  deepRgb: [number, number, number];
  highlightRgb: [number, number, number];
}

export interface GroundingStepConfig {
  id: SenseId;
  count: number;
  shortLabel: LocalizedText;
  sentence: LocalizedText;
  toneHz: number;
  palette: StepPalette;
  mandala: MandalaConfig;
}

export interface UiCopy {
  brandTitle: string;
  menuHeadline: string;
  startButton: string;
  exitButton: string;
  exitTitle: string;
  exitHint: string;
  returnButton: string;
  backButton: string;
  nextButton: string;
  finishButton: string;
  restartButton: string;
  musicOnLabel: string;
  musicOffLabel: string;
  musicToggleAria: string;
  installLabel: string;
  installAria: string;
  iosInstallTitle: string;
  iosInstallStep1: string;
  iosInstallStep2: string;
  iosInstallClose: string;
  tapMandalaAria: string;
  orbsGroupAria: string;
  langSwitchAria: string;
  completionSentence: string;
  footerLinkLabel: string;
  footerLinkAria: string;
  hubLinkLabel: string;
  hubLinkAria: string;
  updatesButtonLabel: string;
  updatesButtonAria: string;
  updatesTitle: string;
  updatesSubtitle: string;
  updatesVersionLabel: string;
  updatesCheckButton: string;
  updatesChecking: string;
  updatesUpToDate: string;
  updatesAvailableInline: string;
  updatesInstallNow: string;
  updatesClose: string;
  swUpdatePromptText: string;
  swUpdateNowButton: string;
  swUpdateLaterButton: string;
}
