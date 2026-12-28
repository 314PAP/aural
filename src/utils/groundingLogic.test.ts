import assert from 'node:assert/strict';
import test from 'node:test';
import { getMandalaConfigForState, GROUNDING_STEPS } from '../data/groundingSteps';
import {
  COMPLETION_MELODY_INDICES,
  computeSmoothBlend,
  getCompletionMelodySchedule,
  getNextDestination,
  getPreviousDestination,
  getStepByIndex,
  getStepIndexById,
  interpolateMandala,
  lerpValue,
  LOCALE_STORAGE_KEY,
  parseInitialView,
  persistLocale,
  readStoredLocale,
} from './groundingLogic';

test('step navigation moves cleanly across 5-4-3-2-1 and completion', () => {
  assert.equal(GROUNDING_STEPS.length, 5);
  assert.equal(getStepByIndex(0).count, 5);
  assert.equal(getStepByIndex(4).count, 1);
  assert.equal(getStepIndexById('hear'), 2);

  assert.deepEqual(getNextDestination(0), { view: 'step', stepIndex: 1 });
  assert.deepEqual(getNextDestination(4), { view: 'complete', stepIndex: 4 });
  assert.deepEqual(getPreviousDestination(0), { view: 'menu', stepIndex: 0 });
  assert.deepEqual(getPreviousDestination(3), { view: 'step', stepIndex: 2 });
});

test('mandala interpolation morphs smoothly between states without overshoot', () => {
  assert.equal(lerpValue(0, 10, -0.5), 0);
  assert.equal(lerpValue(0, 10, 1.5), 10);
  assert.equal(lerpValue(0, 10, 0.5), 5);

  const see = getMandalaConfigForState('see');
  const taste = getMandalaConfigForState('taste');
  const mid = interpolateMandala(see, taste, 0.5);

  assert.equal(mid.petals, (see.petals + taste.petals) / 2);
  assert.equal(mid.primaryRgb[0], (see.primaryRgb[0] + taste.primaryRgb[0]) / 2);
  assert.equal(mid.accentAltRgb[1], (see.accentAltRgb[1] + taste.accentAltRgb[1]) / 2);
  assert.equal(mid.deepRgb[2], (see.deepRgb[2] + taste.deepRgb[2]) / 2);
  assert.equal(mid.spinSpeed, (see.spinSpeed + taste.spinSpeed) / 2);
  assert.equal(computeSmoothBlend(-1), 0);
  assert.equal(computeSmoothBlend(0.5), 0.5);
  assert.ok(computeSmoothBlend(0.25) < 0.25);
  assert.equal(computeSmoothBlend(2), 1);
});

test('all mandala states avoid white RGB values and offer multi-shade depth', () => {
  const states = ['menu', 'see', 'touch', 'hear', 'smell', 'taste', 'complete'] as const;
  for (const state of states) {
    const cfg = getMandalaConfigForState(state);
    const colors = [cfg.primaryRgb, cfg.secondaryRgb, cfg.accentAltRgb, cfg.deepRgb, cfg.highlightRgb];
    for (const rgb of colors) {
      assert.ok(Math.max(...rgb) <= 235, `Expected non-white RGB in ${state}`);
      assert.ok(Math.min(...rgb) < 200, `Expected saturated RGB in ${state}`);
    }
    assert.notDeepEqual(cfg.primaryRgb, cfg.accentAltRgb);
    assert.notDeepEqual(cfg.primaryRgb, cfg.secondaryRgb);
  }
});

test('parseInitialView supports autostart, step id/count, and complete view', () => {
  assert.deepEqual(parseInitialView(''), { view: 'menu', stepIndex: 0 });
  assert.deepEqual(parseInitialView('?autostart=1'), { view: 'step', stepIndex: 0 });
  assert.deepEqual(parseInitialView('?step=hear'), { view: 'step', stepIndex: 2 });
  assert.deepEqual(parseInitialView('?step=2'), { view: 'step', stepIndex: 3 });
  assert.deepEqual(parseInitialView('?view=complete'), { view: 'complete', stepIndex: 4 });
});

test('locale storage defaults to Czech and persists English selection', () => {
  const store = new Map<string, string>();
  const memoryStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  };

  assert.equal(readStoredLocale(memoryStorage), 'cs');
  persistLocale(memoryStorage, 'en');
  assert.equal(store.get(LOCALE_STORAGE_KEY), 'en');
  assert.equal(readStoredLocale(memoryStorage), 'en');
});

test('completion melody covers all five keys in ascending order with spaced delays', () => {
  const schedule = getCompletionMelodySchedule();
  assert.equal(schedule.length, COMPLETION_MELODY_INDICES.length);
  assert.equal(new Set(schedule.map((item) => item.stepIndex)).size, 5);
  for (let i = 0; i < schedule.length; i += 1) {
    const item = schedule[i];
    assert.ok(item.stepIndex >= 0 && item.stepIndex < GROUNDING_STEPS.length);
    if (i > 0) {
      assert.ok(item.delayMs > schedule[i - 1].delayMs);
    }
  }
});

