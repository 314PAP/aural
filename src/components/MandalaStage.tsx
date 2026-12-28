import { useEffect, useLayoutEffect, useRef } from 'react';
import { getMandalaConfigForState } from '../data/groundingSteps';
import type { MandalaConfig, MandalaStateId } from '../data/groundingTypes';
import { drawAmbientFieldFrame, type NoteRipple } from '../utils/ambientFieldRenderer';
import { computeSmoothBlend, interpolateMandala } from '../utils/groundingLogic';
import { drawMandalaFrame } from '../utils/mandalaRenderer';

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

  const initialConfig = getMandalaConfigForState(stateId);
  const fromConfigRef = useRef<MandalaConfig>(initialConfig);
  const toConfigRef = useRef<MandalaConfig>(initialConfig);
  const colorConfigRef = useRef<MandalaConfig>({ ...initialConfig });
  const transitionElapsedRef = useRef(1);
  const ripplesRef = useRef<NoteRipple[]>([]);
  const elapsedRef = useRef(0);
  const lastSeqRef = useRef(0);
  const anchorRef = useRef({ cx: 200, cy: 200, size: 240 });

  useEffect(() => {
    const nextConfig = getMandalaConfigForState(stateId);
    if (toConfigRef.current === nextConfig) {
      return;
    }
    fromConfigRef.current = toConfigRef.current;
    toConfigRef.current = nextConfig;
    transitionElapsedRef.current = 0;
  }, [stateId]);

  useLayoutEffect(() => {
    const container = frameRef.current;
    if (!container) {
      return;
    }
    const rect = container.getBoundingClientRect();
    anchorRef.current = {
      cx: rect.left + rect.width * 0.5,
      cy: rect.top + rect.height * 0.5,
      size: Math.max(120, Math.min(rect.width, rect.height)),
    };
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
    let viewW = 1;
    let viewH = 1;
    let lastNow = performance.now();
    let rotPrimary = 0;
    let rotSecondary = 0;

    const syncGeometry = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      viewW = Math.max(1, window.innerWidth);
      viewH = Math.max(1, window.innerHeight);
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const rect = container.getBoundingClientRect();
      anchorRef.current = {
        cx: rect.left + rect.width * 0.5,
        cy: rect.top + rect.height * 0.5,
        size: Math.max(120, Math.min(rect.width, rect.height)),
      };

      if (prefersReduced) {
        ctx.clearRect(0, 0, viewW, viewH);
        const { cx, cy, size } = anchorRef.current;
        drawAmbientFieldFrame(ctx, viewW, viewH, cx, cy, size * 0.45, toConfigRef.current, 0, []);
        drawMandalaFrame(ctx, cx, cy, size, toConfigRef.current, toConfigRef.current, toConfigRef.current, 1, 0, 0, 0);
      }
    };

    syncGeometry();
    const observer = new ResizeObserver(syncGeometry);
    observer.observe(container);
    if (container.parentElement?.parentElement) {
      observer.observe(container.parentElement.parentElement);
    }
    observer.observe(document.body);
    window.addEventListener('resize', syncGeometry);
    window.addEventListener('orientationchange', syncGeometry);
    window.visualViewport?.addEventListener('resize', syncGeometry);

    const renderLoop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;
      elapsedRef.current += dt;

      if (transitionElapsedRef.current < 1) {
        transitionElapsedRef.current = Math.min(1, transitionElapsedRef.current + dt / 1.05);
      }
      const blendProgress = computeSmoothBlend(transitionElapsedRef.current);

      const colorLerp = 1 - Math.exp(-dt * 3.1);
      colorConfigRef.current = interpolateMandala(
        colorConfigRef.current,
        toConfigRef.current,
        colorLerp,
      );

      const speed = colorConfigRef.current.spinSpeed;
      rotPrimary += dt * speed;
      rotSecondary -= dt * speed * 0.68;

      if (ripplesRef.current.length > 0) {
        ripplesRef.current = ripplesRef.current.filter(
          (ripple) => elapsedRef.current - ripple.bornAt <= 2.9,
        );
      }

      ctx.clearRect(0, 0, viewW, viewH);
      const { cx, cy, size } = anchorRef.current;
      const outerR = size * colorConfigRef.current.outerRadiusRatio * 1.06;

      drawAmbientFieldFrame(
        ctx,
        viewW,
        viewH,
        cx,
        cy,
        outerR,
        colorConfigRef.current,
        elapsedRef.current,
        ripplesRef.current,
      );

      drawMandalaFrame(
        ctx,
        cx,
        cy,
        size,
        fromConfigRef.current,
        toConfigRef.current,
        colorConfigRef.current,
        blendProgress,
        rotPrimary,
        rotSecondary,
        elapsedRef.current,
      );

      rafId = window.requestAnimationFrame(renderLoop);
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReduced = event.matches;
      window.cancelAnimationFrame(rafId);
      syncGeometry();
      if (!prefersReduced) {
        lastNow = performance.now();
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };

    motionQuery.addEventListener('change', handleMotionChange);

    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(renderLoop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', syncGeometry);
      window.removeEventListener('orientationchange', syncGeometry);
      window.visualViewport?.removeEventListener('resize', syncGeometry);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-[1]"
      />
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
      />
    </>
  );
}
