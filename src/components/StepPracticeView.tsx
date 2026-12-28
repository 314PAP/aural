import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GROUNDING_STEPS } from '../data/groundingSteps';
import type { GroundingStepConfig, Locale, UiCopy } from '../data/groundingTypes';
import { usePressPulse } from '../hooks/usePressPulse';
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
  const { pressedKey, triggerPress } = usePressPulse(280);

  return (
    <div
      key={step.id}
      className="calm-appear w-full max-w-[min(100%,42rem)] mx-auto flex flex-col items-center text-center gap-[clamp(0.95rem,2.2vh,1.5rem)]"
    >
      <h1
        className="type-step-sentence font-semibold"
        style={{
          color: step.palette.textPrimary,
          textShadow: `0 0 28px rgba(${step.palette.accentRgb}, 0.36)`,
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

      <div className="flex items-center justify-center gap-[clamp(0.7rem,2vw,1.15rem)]">
        <button
          type="button"
          data-pressed={pressedKey === 'back' ? 'true' : 'false'}
          onClick={() => {
            triggerPress('back');
            onBack();
          }}
          className="glass-cube-btn type-body font-medium inline-flex items-center gap-[0.45em] px-[1.45em] py-[0.76em] min-h-[2.95rem] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
          style={{ color: step.palette.textSecondary }}
        >
          <ArrowLeft className="relative z-10 w-[1em] h-[1em] shrink-0" aria-hidden="true" />
          <span className="relative z-10">{copy.backButton}</span>
        </button>

        <button
          type="button"
          data-pressed={pressedKey === 'next' ? 'true' : 'false'}
          onClick={() => {
            triggerPress('next');
            onNext();
          }}
          className="glass-cube-primary type-body font-semibold inline-flex items-center gap-[0.5em] px-[1.85em] py-[0.76em] min-h-[2.95rem] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--theme-accent)]"
        >
          <span className="relative z-10">{primaryLabel}</span>
          <ArrowRight className="relative z-10 w-[1.05em] h-[1.05em] shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
