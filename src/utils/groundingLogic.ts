import { GROUNDING_STEPS } from '../data/groundingSteps';
import type {
  GroundingStepConfig,
  Locale,
  MandalaConfig,
  SenseId,
  ViewMode,
} from '../data/groundingTypes';

export const LOCALE_STORAGE_KEY = 'pipap_grounding_locale_v1';

export interface NavigationResult {
  view: ViewMode;
  stepIndex: number;
}

export function getStepByIndex(index: number): GroundingStepConfig {
  const safeIndex = Math.max(0, Math.min(GROUNDING_STEPS.length - 1, index));
  return GROUNDING_STEPS[safeIndex];
}

export function getStepIndexById(id: SenseId): number {
  const found = GROUNDING_STEPS.findIndex((step) => step.id === id);
  return found >= 0 ? found : 0;
}

export function getNextDestination(currentStepIndex: number): NavigationResult {
  if (currentStepIndex < GROUNDING_STEPS.length - 1) {
    return { view: 'step', stepIndex: currentStepIndex + 1 };
  }
  return { view: 'complete', stepIndex: GROUNDING_STEPS.length - 1 };
}

export function getPreviousDestination(currentStepIndex: number): NavigationResult {
  if (currentStepIndex > 0) {
    return { view: 'step', stepIndex: currentStepIndex - 1 };
  }
  return { view: 'menu', stepIndex: 0 };
}

export function parseInitialView(search: string): NavigationResult {
  const params = new URLSearchParams(search);
  if (params.get('autostart') === '1') {
    return { view: 'step', stepIndex: 0 };
  }
  const stepParam = params.get('step');
  if (stepParam) {
    const asSense = GROUNDING_STEPS.findIndex((step) => step.id === stepParam);
    if (asSense >= 0) {
      return { view: 'step', stepIndex: asSense };
    }
    const asCount = GROUNDING_STEPS.findIndex((step) => String(step.count) === stepParam);
    if (asCount >= 0) {
      return { view: 'step', stepIndex: asCount };
    }
  }
  if (params.get('view') === 'complete') {
    return { view: 'complete', stepIndex: GROUNDING_STEPS.length - 1 };
  }
  return { view: 'menu', stepIndex: 0 };
}

export function lerpValue(current: number, target: number, factor: number): number {
  const clamped = Math.max(0, Math.min(1, factor));
  return current + (target - current) * clamped;
}

export function lerpRgb(
  current: [number, number, number],
  target: [number, number, number],
  factor: number,
): [number, number, number] {
  return [
    lerpValue(current[0], target[0], factor),
    lerpValue(current[1], target[1], factor),
    lerpValue(current[2], target[2], factor),
  ];
}

export function interpolateMandala(
  current: MandalaConfig,
  target: MandalaConfig,
  factor: number,
): MandalaConfig {
  return {
    petals: lerpValue(current.petals, target.petals, factor),
    rings: lerpValue(current.rings, target.rings, factor),
    innerRadiusRatio: lerpValue(current.innerRadiusRatio, target.innerRadiusRatio, factor),
    outerRadiusRatio: lerpValue(current.outerRadiusRatio, target.outerRadiusRatio, factor),
    curvature: lerpValue(current.curvature, target.curvature, factor),
    spinSpeed: lerpValue(current.spinSpeed, target.spinSpeed, factor),
    primaryRgb: lerpRgb(current.primaryRgb, target.primaryRgb, factor),
    secondaryRgb: lerpRgb(current.secondaryRgb, target.secondaryRgb, factor),
    accentAltRgb: lerpRgb(current.accentAltRgb, target.accentAltRgb, factor),
    deepRgb: lerpRgb(current.deepRgb, target.deepRgb, factor),
    highlightRgb: lerpRgb(current.highlightRgb, target.highlightRgb, factor),
  };
}

export function computeSmoothBlend(progress: number): number {
  const t = Math.max(0, Math.min(1, progress));
  return t * t * (3 - 2 * t);
}

export function readStoredLocale(storage: Pick<Storage, 'getItem'> | null): Locale {
  if (!storage) {
    return 'cs';
  }
  try {
    const value = storage.getItem(LOCALE_STORAGE_KEY);
    return value === 'en' ? 'en' : 'cs';
  } catch {
    return 'cs';
  }
}

export interface MelodyNoteEvent {
  stepIndex: number;
  delayMs: number;
}

export const COMPLETION_MELODY_INDICES: readonly number[] = [4, 3, 2, 1, 0, 2, 4];
export const COMPLETION_MELODY_INTERVAL_MS = 460;

export function getCompletionMelodySchedule(): MelodyNoteEvent[] {
  return COMPLETION_MELODY_INDICES.map((stepIndex, position) => ({
    stepIndex,
    delayMs: position * COMPLETION_MELODY_INTERVAL_MS,
  }));
}

export function persistLocale(
  storage: Pick<Storage, 'setItem'> | null,
  locale: Locale,
): void {
  if (!storage) {
    return;
  }
  try {
    storage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Bezpečné ignorování při nedostupném úložišti
  }
}

