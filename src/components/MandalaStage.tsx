import { useEffect, useRef } from 'react';
import { getMandalaConfigForState } from '../data/groundingSteps';
import type { MandalaConfig, MandalaStateId } from '../data/groundingTypes';
import { interpolateMandala } from '../utils/groundingLogic';
import { drawMandalaFrame, type NoteRipple } from '../utils/mandalaRenderer';

export interface RippleSignal {
  seq: number;
  rgb: [number, number, number];
}

interface MandalaStageProps {
  stateId: MandalaStateId;
  accentHex: string;
  ariaLabel: string;
  rippleSignal: RippleSignal | null;
  onActivate: () => void;
}

export function MandalaStage({
  stateId,
  accentHex,
  ariaLabel,
  rippleSignal,
  onActivate,
}: MandalaStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef<HTMLButtonElement | null>(null);
  const targetConfigRef = useRef<MandalaConfig>(getMandalaConfigForState(stateId));
  const currentConfigRef = useRef<MandalaConfig>({ ...targetConfigRef.current });
  const ripplesRef = useRef<NoteRipple[]>([]);
  const elapsedRef = useRef(0);
  const lastSeqRef = useRef(0);

  useEffect(() => {
    targetConfigRef.current = getMandalaConfigForState(stateId);
  }, [stateId]);

  useEffect(() => {
    if (!rippleSignal || rippleSignal.seq === lastSeqRef.current) {
      return;
    }
    lastSeqRef.current = rippleSignal.seq;
    ripplesRef.current = [
      ...ripplesRef.current.slice(-5),
      { bornAt: elapsedRef.current, rgb: rippleSignal.rgb },
    ];
  }, [rippleSignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = frameRef.current;
    if (!canvas || !container) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let lastNow = performance.now();
    let rotPrimary = 0;
    let rotSecondary = 0;

    const syncCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReduced) {
        drawMandalaFrame(ctx, width, height, targetConfigRef.current, 0, 0, 0, []);
      }
    };

    syncCanvasSize();
    const observer = new ResizeObserver(syncCanvasSize);
    observer.observe(container);

    const renderLoop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;
      elapsedRef.current += dt;

      const morphRate = 1 - Math.exp(-dt * 2.2);
      currentConfigRef.current = interpolateMandala(
        currentConfigRef.current,
        targetConfigRef.current,
        morphRate,
      );

      const speed = currentConfigRef.current.spinSpeed;
      rotPrimary += dt * speed;
      rotSecondary -= dt * speed * 0.68;

      if (ripplesRef.current.length > 0) {
        ripplesRef.current = ripplesRef.current.filter(
          (ripple) => elapsedRef.current - ripple.bornAt <= 2.3,
        );
      }

      drawMandalaFrame(
        ctx,
        width,
        height,
        currentConfigRef.current,
        rotPrimary,
        rotSecondary,
        elapsedRef.current,
        ripplesRef.current,
      );

      rafId = window.requestAnimationFrame(renderLoop);
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReduced = event.matches;
      window.cancelAnimationFrame(rafId);
      if (prefersReduced) {
        drawMandalaFrame(ctx, width, height, targetConfigRef.current, 0, 0, 0, []);
      } else {
        lastNow = performance.now();
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };

    motionQuery.addEventListener('change', handleMotionChange);

    if (prefersReduced) {
      drawMandalaFrame(ctx, width, height, targetConfigRef.current, 0, 0, 0, []);
    } else {
      rafId = window.requestAnimationFrame(renderLoop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <button
      ref={frameRef}
      type="button"
      onClick={onActivate}
      aria-label={ariaLabel}
      data-testid="mandala-stage"
      data-mandala-state={stateId}
      className="mandala-frame relative overflow-visible flex items-center justify-center cursor-pointer bg-transparent border-0 p-0 focus-visible:outline-2 focus-visible:outline-offset-6 rounded-2xl shrink-0"
      style={{
        outlineColor: accentHex,
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="w-full h-full block pointer-events-none"
      />
    </button>
  );
}
