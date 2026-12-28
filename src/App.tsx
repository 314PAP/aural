import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CompletionView } from './components/CompletionView';
import { ExitOverlay } from './components/ExitOverlay';
import { HeaderBar } from './components/HeaderBar';
import { MandalaStage, type RippleSignal } from './components/MandalaStage';
import { NumberAnnouncement } from './components/NumberAnnouncement';
import { PipapFooter } from './components/PipapFooter';
import { SacredGeometryBackdrop } from './components/SacredGeometryBackdrop';
import { StepMenuGrid } from './components/StepMenuGrid';
import { StepPracticeView } from './components/StepPracticeView';
import { getPaletteForState, GROUNDING_STEPS, UI_COPY } from './data/groundingSteps';
import type {
  GroundingStepConfig,
  Locale,
  MandalaStateId,
  ViewMode,
} from './data/groundingTypes';
import { calmAudio } from './utils/ambientAudio';
import {
  getCompletionMelodySchedule,
  getNextDestination,
  getPreviousDestination,
  getStepByIndex,
  parseInitialView,
  persistLocale,
  readStoredLocale,
} from './utils/groundingLogic';

interface GlideState {
  seq: number;
  count: number;
  accentHex: string;
  accentRgb: string;
  textPrimary: string;
}

function parseRgbTuple(rgbText: string): [number, number, number] {
  const parts = rgbText.split(',').map((item) => Number(item.trim()));
  return [parts[0] || 67, parts[1] || 227, parts[2] || 247];
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(() =>
    readStoredLocale(typeof window !== 'undefined' ? window.localStorage : null),
  );
  const [view, setView] = useState<ViewMode>(() =>
    parseInitialView(typeof window !== 'undefined' ? window.location.search : '').view,
  );
  const [stepIndex, setStepIndex] = useState<number>(() =>
    parseInitialView(typeof window !== 'undefined' ? window.location.search : '').stepIndex,
  );
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [activeEndingNote, setActiveEndingNote] = useState<GroundingStepConfig['id'] | null>(
    null,
  );
  const [melodyNoteId, setMelodyNoteId] = useState<GroundingStepConfig['id'] | null>(null);
  const [ripple, setRipple] = useState<RippleSignal | null>(null);
  const [glide, setGlide] = useState<GlideState | null>(null);
  const [exitRequested, setExitRequested] = useState(false);

  const userMutedRef = useRef(false);
  const rippleSeqRef = useRef(0);
  const glideSeqRef = useRef(0);
  const endingNoteTimerRef = useRef<number | null>(null);
  const melodyTimersRef = useRef<number[]>([]);

  const copy = UI_COPY[locale];
  const activeStep = getStepByIndex(stepIndex);
  const mandalaState: MandalaStateId =
    view === 'menu' ? 'menu' : view === 'complete' ? 'complete' : activeStep.id;
  const activePalette = getPaletteForState(mandalaState);

  // Synchronizace barevné palety celé stránky do odstínů aktuálního kroku
  useLayoutEffect(() => {
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--theme-deep', activePalette.deepBg);
    rootStyle.setProperty('--theme-mid', activePalette.midBg);
    rootStyle.setProperty('--theme-glow', activePalette.glowBg);
    rootStyle.setProperty('--theme-accent', activePalette.accentHex);
    rootStyle.setProperty('--theme-accent-rgb', activePalette.accentRgb);
    rootStyle.setProperty('--theme-text', activePalette.textPrimary);
    rootStyle.setProperty('--theme-text-soft', activePalette.textSecondary);
    rootStyle.setProperty('--theme-text-muted', activePalette.textMuted);
    rootStyle.setProperty('--theme-ink-on-accent', activePalette.inkOnAccent);
  }, [activePalette]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = `${copy.brandTitle} · ${locale === 'cs' ? 'Uzemnění' : 'Grounding'}`;
  }, [locale, copy.brandTitle]);

  useEffect(() => {
    document.body.dataset.view = view;
    document.body.dataset.step = mandalaState;
  }, [view, mandalaState]);

  const ensureAmbientStarted = useCallback(() => {
    if (userMutedRef.current || calmAudio.isMusicActive()) {
      return;
    }
    if (calmAudio.startMusic()) {
      setMusicEnabled(true);
    }
  }, []);

  const emitRipple = useCallback((rgbText: string) => {
    rippleSeqRef.current += 1;
    setRipple({ seq: rippleSeqRef.current, rgb: parseRgbTuple(rgbText) });
  }, []);

  const triggerGlide = useCallback((step: GroundingStepConfig) => {
    glideSeqRef.current += 1;
    setGlide({
      seq: glideSeqRef.current,
      count: step.count,
      accentHex: step.palette.accentHex,
      accentRgb: step.palette.accentRgb,
      textPrimary: step.palette.textPrimary,
    });
  }, []);

  const clearCompletionMelody = useCallback(() => {
    melodyTimersRef.current.forEach((id) => window.clearTimeout(id));
    melodyTimersRef.current = [];
    setMelodyNoteId(null);
  }, []);

  const playCompletionMelody = useCallback(
    (playAudio: boolean) => {
      clearCompletionMelody();
      const schedule = getCompletionMelodySchedule();
      const timers: number[] = [];

      schedule.forEach(({ stepIndex: targetIdx, delayMs }) => {
        const timerId = window.setTimeout(() => {
          const target = getStepByIndex(targetIdx);
          setMelodyNoteId(target.id);
          emitRipple(target.palette.accentRgb);
          if (playAudio) {
            calmAudio.playNote(target.toneHz, 0.11);
          }
        }, delayMs + 260);
        timers.push(timerId);
      });

      const lastDelay = schedule[schedule.length - 1]?.delayMs ?? 0;
      timers.push(
        window.setTimeout(() => {
          setMelodyNoteId(null);
        }, lastDelay + 820),
      );
      melodyTimersRef.current = timers;
    },
    [clearCompletionMelody, emitRipple],
  );

  // Na závěrečné obrazovce zahrajeme krátkou ukázkovou melodii na osmiúhelníkových tlačítkách
  useEffect(() => {
    if (view !== 'complete') {
      clearCompletionMelody();
      return;
    }
    playCompletionMelody(true);
    return () => {
      clearCompletionMelody();
    };
  }, [view, clearCompletionMelody, playCompletionMelody]);

  // Hudba se automaticky spustí hned po prvním klepnutí nebo stisku klávesy
  useEffect(() => {
    const startOnFirstGesture = () => {
      ensureAmbientStarted();
      window.removeEventListener('pointerdown', startOnFirstGesture);
      window.removeEventListener('keydown', startOnFirstGesture);
    };
    window.addEventListener('pointerdown', startOnFirstGesture, { passive: true });
    window.addEventListener('keydown', startOnFirstGesture, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', startOnFirstGesture);
      window.removeEventListener('keydown', startOnFirstGesture);
      if (endingNoteTimerRef.current !== null) {
        window.clearTimeout(endingNoteTimerRef.current);
      }
      melodyTimersRef.current.forEach((id) => window.clearTimeout(id));
      calmAudio.stopMusic();
    };
  }, [ensureAmbientStarted]);

  const handleToggleMusic = useCallback(() => {
    if (calmAudio.isMusicActive()) {
      userMutedRef.current = true;
      calmAudio.stopMusic();
      setMusicEnabled(false);
    } else {
      userMutedRef.current = false;
      setMusicEnabled(calmAudio.startMusic());
    }
  }, []);

  const handleSelectLocale = useCallback((nextLocale: Locale) => {
    setLocale(nextLocale);
    persistLocale(typeof window !== 'undefined' ? window.localStorage : null, nextLocale);
  }, []);

  const handleEnterStep = useCallback(
    (index: number) => {
      ensureAmbientStarted();
      const target = getStepByIndex(index);
      calmAudio.playNote(target.toneHz);
      emitRipple(target.palette.accentRgb);
      triggerGlide(target);
      setStepIndex(index);
      setView('step');
    },
    [ensureAmbientStarted, emitRipple, triggerGlide],
  );

  const handlePlayKey = useCallback(
    (index: number) => {
      ensureAmbientStarted();
      const target = getStepByIndex(index);
      calmAudio.playNote(target.toneHz, 0.14);
      emitRipple(target.palette.accentRgb);
      triggerGlide(target);

      if (view === 'complete') {
        clearCompletionMelody();
        setActiveEndingNote(target.id);
        if (endingNoteTimerRef.current !== null) {
          window.clearTimeout(endingNoteTimerRef.current);
        }
        endingNoteTimerRef.current = window.setTimeout(() => {
          setActiveEndingNote(null);
        }, 700);
        return;
      }

      setStepIndex(index);
      setView('step');
    },
    [ensureAmbientStarted, emitRipple, triggerGlide, view, clearCompletionMelody],
  );

  const handleGoHome = useCallback(() => {
    setView('menu');
    setGlide(null);
  }, []);

  const handleNext = useCallback(() => {
    ensureAmbientStarted();
    const dest = getNextDestination(stepIndex);
    if (dest.view === 'complete') {
      calmAudio.playCompletionChord();
      emitRipple(getPaletteForState('complete').accentRgb);
      setGlide(null);
    } else {
      const target = getStepByIndex(dest.stepIndex);
      calmAudio.playNote(target.toneHz);
      emitRipple(target.palette.accentRgb);
      triggerGlide(target);
    }
    setView(dest.view);
    setStepIndex(dest.stepIndex);
  }, [ensureAmbientStarted, stepIndex, emitRipple, triggerGlide]);

  const handleBack = useCallback(() => {
    ensureAmbientStarted();
    const dest = getPreviousDestination(stepIndex);
    if (dest.view === 'step') {
      const target = getStepByIndex(dest.stepIndex);
      calmAudio.playNote(target.toneHz);
      emitRipple(target.palette.accentRgb);
      triggerGlide(target);
    } else {
      setGlide(null);
    }
    setView(dest.view);
    setStepIndex(dest.stepIndex);
  }, [ensureAmbientStarted, stepIndex, emitRipple, triggerGlide]);

  const handleRestart = useCallback(() => {
    setExitRequested(false);
    handleEnterStep(0);
  }, [handleEnterStep]);

  const handleExit = useCallback(() => {
    clearCompletionMelody();
    calmAudio.stopMusic();
    setMusicEnabled(false);
    window.close();
    window.setTimeout(() => {
      if (!window.closed) {
        setExitRequested(true);
      }
    }, 120);
  }, [clearCompletionMelody]);

  const handleMandalaClick = useCallback(() => {
    ensureAmbientStarted();
    if (view === 'menu') {
      handleEnterStep(0);
    } else if (view === 'step') {
      handleNext();
    } else {
      playCompletionMelody(true);
    }
  }, [ensureAmbientStarted, view, handleEnterStep, handleNext, playCompletionMelody]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const num = Number(event.key);
      if (num >= 1 && num <= 5) {
        const idx = GROUNDING_STEPS.findIndex((item) => item.count === num);
        if (idx >= 0) {
          event.preventDefault();
          handlePlayKey(idx);
        }
        return;
      }
      if (view !== 'step') {
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handleBack();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        handleGoHome();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [view, handlePlayKey, handleNext, handleBack, handleGoHome]);

  return (
    <>
      <SacredGeometryBackdrop />
      <div className="under-glass-pane" aria-hidden="true" />
      <div className="over-glass-glaze" aria-hidden="true" />
      <div className="safe-shell flex-1 flex flex-col items-center justify-between min-h-[100dvh] w-full max-w-[min(100%,72rem)] mx-auto gap-[clamp(0.75rem,2vh,1.4rem)]">
        <HeaderBar
            locale={locale}
            copy={copy}
            musicEnabled={musicEnabled}
            onToggleMusic={handleToggleMusic}
            onSelectLocale={handleSelectLocale}
            onGoHome={handleGoHome}
          />

          <main className="flex flex-col items-center justify-center gap-[clamp(0.9rem,2.3vh,1.6rem)] py-[clamp(0.25rem,0.9vh,0.75rem)]">
            <div className="relative flex items-center justify-center">
              <MandalaStage
                stateId={mandalaState}
                accentHex={activePalette.accentHex}
                ariaLabel={copy.tapMandalaAria}
                rippleSignal={ripple}
                onActivate={handleMandalaClick}
              />
              {glide && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <NumberAnnouncement
                    announcementKey={glide.seq}
                    count={glide.count}
                    accentHex={glide.accentHex}
                    accentRgb={glide.accentRgb}
                    textPrimary={glide.textPrimary}
                  />
                </div>
              )}
            </div>

            {view === 'menu' && (
              <StepMenuGrid
                locale={locale}
                copy={copy}
                onStart={() => handleEnterStep(0)}
                onExit={handleExit}
                onPlayKey={handlePlayKey}
              />
            )}

            {view === 'step' && (
              <StepPracticeView
                step={activeStep}
                stepIndex={stepIndex}
                locale={locale}
                copy={copy}
                onPlayKey={handlePlayKey}
                onBack={handleBack}
                onNext={handleNext}
              />
            )}

            {view === 'complete' && (
              <CompletionView
                locale={locale}
                copy={copy}
                activeNoteId={activeEndingNote}
                melodyNoteId={melodyNoteId}
                onPlayKey={handlePlayKey}
                onRestart={handleRestart}
                onExit={handleExit}
              />
            )}
          </main>

        <PipapFooter copy={copy} />
      </div>
      {exitRequested && <ExitOverlay copy={copy} onReturn={() => setExitRequested(false)} />}
    </>
  );
}
