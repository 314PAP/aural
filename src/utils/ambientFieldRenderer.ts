import type { MandalaConfig } from '../data/groundingTypes';

export interface NoteRipple {
  bornAt: number;
  rgb: [number, number, number];
}

function clampChannel(value: number): number {
  return Math.max(0, Math.min(232, Math.round(value)));
}

export function fieldRgba(rgb: [number, number, number], alpha: number): string {
  const safeAlpha = Math.max(0, Math.min(1, alpha));
  return `rgba(${clampChannel(rgb[0])}, ${clampChannel(rgb[1])}, ${clampChannel(rgb[2])}, ${safeAlpha.toFixed(3)})`;
}

export function blendRgb(
  a: [number, number, number],
  b: [number, number, number],
  ratio: number,
): [number, number, number] {
  return [
    a[0] + (b[0] - a[0]) * ratio,
    a[1] + (b[1] - a[1]) * ratio,
    a[2] + (b[2] - a[2]) * ratio,
  ];
}

/**
 * Klidné světelné proudy, smítka a vlnové ozvěny šířící se z mandaly po celé ploše obrazovky
 */
export function drawAmbientFieldFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cx: number,
  cy: number,
  mandalaOuterR: number,
  config: MandalaConfig,
  elapsedSeconds: number,
  ripples: readonly NoteRipple[],
): void {
  const fullR = Math.hypot(width, height) * 0.56;
  const primary = config.primaryRgb;
  const secondary = config.secondaryRgb;
  const alt = config.accentAltRgb;
  const deep = config.deepRgb;
  const light = config.highlightRgb;

  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Široká projekce barev mandaly do skleněné desky po celé ploše
  const projection = ctx.createRadialGradient(cx, cy, mandalaOuterR * 0.2, cx, cy, fullR);
  projection.addColorStop(0, fieldRgba(secondary, 0.18));
  projection.addColorStop(0.32, fieldRgba(primary, 0.1));
  projection.addColorStop(0.65, fieldRgba(alt, 0.055));
  projection.addColorStop(1, fieldRgba(deep, 0));
  ctx.fillStyle = projection;
  ctx.fillRect(0, 0, width, height);

  // Jemný prstenec posvátného světla obepínající střed mandaly pod sklem
  const sacredHalo = ctx.createRadialGradient(
    cx,
    cy,
    mandalaOuterR * 0.72,
    cx,
    cy,
    mandalaOuterR * 1.38,
  );
  sacredHalo.addColorStop(0, fieldRgba(deep, 0));
  sacredHalo.addColorStop(0.45, fieldRgba(primary, 0.12));
  sacredHalo.addColorStop(0.75, fieldRgba(alt, 0.06));
  sacredHalo.addColorStop(1, fieldRgba(deep, 0));
  ctx.fillStyle = sacredHalo;
  ctx.beginPath();
  ctx.arc(cx, cy, mandalaOuterR * 1.38, 0, Math.PI * 2);
  ctx.fill();

  // Tři pomalu plynoucí světelné vlny kolem mandaly do celého prostoru
  for (let w = 0; w < 3; w += 1) {
    const dir = w % 2 === 0 ? 1 : -1;
    const baseAngle = elapsedSeconds * dir * (0.04 + w * 0.014) + w * 2.1;
    const sweepR = mandalaOuterR * (1.26 + w * 0.48);
    const sweepTint = w === 0 ? primary : w === 1 ? alt : secondary;

    ctx.strokeStyle = fieldRgba(sweepTint, 0.19 - w * 0.03);
    ctx.lineWidth = Math.max(1.15, fullR * 0.0023);
    ctx.beginPath();
    ctx.arc(cx, cy, sweepR, baseAngle, baseAngle + Math.PI * 0.74);
    ctx.stroke();

    ctx.strokeStyle = fieldRgba(light, 0.11);
    ctx.lineWidth = Math.max(0.8, fullR * 0.0014);
    ctx.beginPath();
    ctx.arc(cx, cy, sweepR * 1.15, baseAngle + 1.25, baseAngle + 2.02);
    ctx.stroke();
  }

  // Světelná smítka se stopou plynoucí po celé ploše obrazovky
  for (let m = 0; m < 22; m += 1) {
    const minOrbit = mandalaOuterR * 0.45;
    const maxOrbit = fullR * 0.92;
    const orbitRatio = (m * 0.079 + (m % 3) * 0.11) % 1;
    const orbitR = minOrbit + (maxOrbit - minOrbit) * orbitRatio;
    const speed = (m % 2 === 0 ? 1 : -1) * (0.032 + (m % 5) * 0.011);
    const angle = elapsedSeconds * speed + m * 1.17;
    const mx = cx + Math.cos(angle) * orbitR;
    const my = cy + Math.sin(angle) * orbitR;
    const trailSpan = speed > 0 ? -0.11 : 0.11;
    const moteTint = m % 3 === 0 ? alt : m % 3 === 1 ? primary : light;
    const distanceFade = Math.max(0.24, 1 - orbitRatio * 0.62);

    ctx.strokeStyle = fieldRgba(moteTint, 0.22 * distanceFade);
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.arc(cx, cy, orbitR, angle + Math.min(0, trailSpan), angle + Math.max(0, trailSpan));
    ctx.stroke();

    ctx.fillStyle = fieldRgba(moteTint, 0.56 * distanceFade);
    ctx.beginPath();
    ctx.arc(mx, my, m % 4 === 0 ? 2.1 : 1.35, 0, Math.PI * 2);
    ctx.fill();
  }

  // Světelné vlny ozvěny šířící se z mandaly až do okrajů skleněné desky
  for (const ripple of ripples) {
    const age = elapsedSeconds - ripple.bornAt;
    if (age < 0 || age > 2.8) {
      continue;
    }
    const progress = age / 2.8;
    const radius = mandalaOuterR * 0.18 + progress * fullR * 0.92;
    const alpha = (1 - progress) * 0.44;
    const tint = blendRgb(ripple.rgb, primary, 0.3);

    ctx.strokeStyle = fieldRgba(tint, alpha);
    ctx.lineWidth = Math.max(1.1, (1 - progress) * 3.2);
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = fieldRgba(blendRgb(ripple.rgb, alt, 0.45), alpha * 0.48);
    ctx.lineWidth = Math.max(0.75, (1 - progress) * 1.6);
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(2, radius * 0.84), 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}
