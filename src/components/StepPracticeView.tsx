import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GROUNDING_STEPS } from '../data/groundingSteps';
import type { GroundingStepConfig, Locale, UiCopy } from '../data/groundingTypes';
import { MusicalKeysBar } from './MusicalKeysBar';

interface StepPracticeViewProps {
  step: GroundingStepConfig;
  stepIndex: number;
  locale: Locale;
  copy: UiCopy;
  onPlayKey: (index: number) => void;
  onBack: () => void;
  onNext: () => void;
}

export function StepPracticeView({
  step,
  stepIndex,
  locale,
  copy,
  onPlayKey,
  onBack,
  onNext,
}: StepPracticeViewProps) {
  const isLastStep = stepIndex === GROUNDING_STEPS.length - 1;
  const primaryLabel = isLastStep ? copy.finishButton : copy.nextButton;

  return (
    <div
      key={step.id}
      className="calm-appear w-full max-w-[min(100%,46rem)] mx-auto flex flex-col items-center text-center gap-[clamp(1rem,2.4vh,1.6rem)]"
    >
      {/* Číslo je součástí věty — žádné velké číslo nad tlačítky */}
      <h1
        className="type-step-sentence font-semibold"
        style={{
          color: step.palette.textPrimary,
          textShadow: `0 0 28px rgba(${step.palette.accentRgb}, 0.34)`,
        }}
      >
        {step.sentence[locale]}
      </h1>

      <MusicalKeysBar
        locale={locale}
        activeStepId={step.id}
        groupAriaLabel={copy.orbsGroupAria}
        onPlayKey={onPlayKey}
      />

      <div className="flex items-center justify-center gap-[clamp(0.7rem,1.9vw,1.15rem)]">
        <button
          type="button"
          onClick={onBack}
          className="liquid-btn-glass type-body font-medium inline-flex items-center gap-[0.45em] px-[1.35em] py-[0.74em] min-h-[2.95rem] rounded-full whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
          style={{ color: step.palette.textSecondary }}
        >
          <ArrowLeft className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
          <span className="relative z-10">{copy.backButton}</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="liquid-btn-primary type-body font-semibold inline-flex items-center gap-[0.5em] px-[1.85em] py-[0.76em] min-h-[2.95rem] rounded-full whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--theme-accent)]"
        >
          <span className="relative z-10">{primaryLabel}</span>
          <ArrowRight className="relative z-10 w-[1.05em] h-[1.05em] shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
