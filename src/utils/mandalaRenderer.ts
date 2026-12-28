import type { MandalaConfig } from '../data/groundingTypes';

export interface NoteRipple {
  bornAt: number;
  rgb: [number, number, number];
}

function clampChannel(value: number): number {
  return Math.max(0, Math.min(234, Math.round(value)));
}

function rgba(rgb: [number, number, number], alpha: number): string {
  return `rgba(${clampChannel(rgb[0])}, ${clampChannel(rgb[1])}, ${clampChannel(rgb[2])}, ${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}

function mixRgb(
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

function drawShadedPetalLayer(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  count: number,
  innerR: number,
  outerR: number,
  curvature: number,
  rotationRad: number,
  colorA: [number, number, number],
  colorB: [number, number, number],
  colorDeep: [number, number, number],
  colorEdge: [number, number, number],
  strokeAlpha: number,
  fillAlpha: number,
  lineWidth: number,
  withFiligree: boolean,
): void {
  const petalCount = Math.max(4, Math.round(count));
  const stepAngle = (Math.PI * 2) / petalCount;
  const spread = stepAngle * (0.28 + curvature * 0.25);
  const midR = innerR + (outerR - innerR) * (0.5 + curvature * 0.14);

  for (let i = 0; i < petalCount; i += 1) {
    const angle = rotationRad + i * stepAngle;
    const tipX = cx + Math.cos(angle) * outerR;
    const tipY = cy + Math.sin(angle) * outerR;
    const baseX = cx + Math.cos(angle) * innerR;
    const baseY = cy + Math.sin(angle) * innerR;

    const leftCtrlX = cx + Math.cos(angle - spread) * midR;
    const leftCtrlY = cy + Math.sin(angle - spread) * midR;
    const rightCtrlX = cx + Math.cos(angle + spread) * midR;
    const rightCtrlY = cy + Math.sin(angle + spread) * midR;

    // Střídání harmonických odstínů mezi lístky pro bohatou vícebarevnou hloubku bez bílé
    const blend = 0.5 + 0.5 * Math.sin(i * 1.45);
    const petalMid = mixRgb(colorA, colorB, blend);
    const petalTip = mixRgb(petalMid, colorEdge, 0.42);

    const grad = ctx.createLinearGradient(baseX, baseY, tipX, tipY);
    grad.addColorStop(0, rgba(colorDeep, fillAlpha * 0.72));
    grad.addColorStop(0.45, rgba(colorA, fillAlpha * 0.88));
    grad.addColorStop(0.78, rgba(petalMid, fillAlpha * 0.94));
    grad.addColorStop(1, rgba(petalTip, fillAlpha * 0.85));

    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.quadraticCurveTo(leftCtrlX, leftCtrlY, tipX, tipY);
    ctx.quadraticCurveTo(rightCtrlX, rightCtrlY, baseX, baseY);
    ctx.closePath();

    ctx.fillStyle = grad;
    ctx.fill();

    ctx.strokeStyle = rgba(mixRgb(colorEdge, petalMid, 0.35), strokeAlpha);
    ctx.lineWidth = lineWidth;
    ctx.stroke();

    if (withFiligree) {
      const innerTip = innerR + (outerR - innerR) * 0.82;
      ctx.strokeStyle = rgba(colorEdge, strokeAlpha * 0.42);
      ctx.lineWidth = Math.max(0.6, lineWidth * 0.5);
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.lineTo(cx + Math.cos(angle) * innerTip, cy + Math.sin(angle) * innerTip);
      ctx.stroke();

      const jewelR = innerR + (outerR - innerR) * 0.56;
      const jx = cx + Math.cos(angle) * jewelR;
      const jy = cy + Math.sin(angle) * jewelR;
      ctx.fillStyle = rgba(mixRgb(colorB, colorEdge, 0.4), strokeAlpha * 0.72);
      ctx.beginPath();
      ctx.arc(jx, jy, Math.max(1.2, lineWidth * 0.95), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function drawMandalaFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  config: MandalaConfig,
  rotationPrimary: number,
  rotationSecondary: number,
  elapsedSeconds: number,
  ripples: readonly NoteRipple[] = [],
): void {
  ctx.clearRect(0, 0, width, height);

  const cx = width * 0.5;
  const cy = height * 0.5;
  const minDim = Math.min(width, height);
  const outerR = minDim * config.outerRadiusRatio * 1.06;
  const innerR = minDim * config.innerRadiusRatio * 0.42;

  const primary = config.primaryRgb;
  const secondary = config.secondaryRgb;
  const alt = config.accentAltRgb;
  const deep = config.deepRgb;
  const light = config.highlightRgb;

  ctx.save();
  // Použití 'source-over' místo agresivního 'lighter', aby se vrstvy nikdy nepřepálily do bílé
  ctx.globalCompositeOperation = 'source-over';

  // Bohatá vícebarevná aura bez kruhového rámu a bez bílého středu
  const aura = ctx.createRadialGradient(cx, cy, minDim * 0.02, cx, cy, minDim * 0.5);
  aura.addColorStop(0, rgba(secondary, 0.34));
  aura.addColorStop(0.28, rgba(primary, 0.2));
  aura.addColorStop(0.58, rgba(deep, 0.14));
  aura.addColorStop(1, rgba(deep, 0));
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(cx, cy, minDim * 0.5, 0, Math.PI * 2);
  ctx.fill();

  // Zadní hluboká vrstva lístků s přechodem mezi deep, secondary a alt
  drawShadedPetalLayer(
    ctx,
    cx,
    cy,
    config.petals,
    innerR * 1.05,
    outerR * 1.03,
    Math.min(0.95, config.curvature + 0.22),
    rotationPrimary * 0.5,
    secondary,
    deep,
    deep,
    mixRgb(secondary, alt, 0.48),
    0.4,
    0.34,
    Math.max(0.9, minDim * 0.0025),
    false,
  );

  // Hlavní vrstva průsvitných skleněných lístků (bohaté odstíny primary + alt)
  drawShadedPetalLayer(
    ctx,
    cx,
    cy,
    config.petals,
    innerR * 1.15,
    outerR * 0.94,
    config.curvature,
    rotationPrimary,
    primary,
    alt,
    secondary,
    light,
    0.66,
    0.44,
    Math.max(1.2, minDim * 0.0032),
    true,
  );

  // Protiběžná střední vrstva s odlišným barevným tónem pro optickou hloubku pod sklem
  drawShadedPetalLayer(
    ctx,
    cx,
    cy,
    Math.max(4, config.petals),
    innerR * 0.74,
    outerR * 0.71,
    Math.min(0.92, config.curvature + 0.1),
    rotationSecondary + Math.PI / Math.max(4, Math.round(config.petals)),
    alt,
    primary,
    deep,
    mixRgb(alt, light, 0.35),
    0.62,
    0.48,
    Math.max(1.1, minDim * 0.0028),
    true,
  );

  // Vnitřní sytá růžice kolem jádra
  drawShadedPetalLayer(
    ctx,
    cx,
    cy,
    Math.max(4, config.petals),
    innerR * 0.22,
    outerR * 0.44,
    Math.max(0.28, config.curvature - 0.12),
    rotationPrimary * 0.78,
    secondary,
    mixRgb(primary, alt, 0.52),
    deep,
    light,
    0.72,
    0.58,
    Math.max(1.1, minDim * 0.0026),
    false,
  );

  // Jemný klouzavý lom světla pod sklem (velmi šetrný screen, bez přepalu)
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const sheenAngle = elapsedSeconds * 0.2;
  const sx = cx + Math.cos(sheenAngle) * outerR * 0.42;
  const sy = cy + Math.sin(sheenAngle) * outerR * 0.42;
  const sheenGrad = ctx.createRadialGradient(sx, sy, 0, sx, sy, outerR * 0.52);
  sheenGrad.addColorStop(0, rgba(mixRgb(alt, light, 0.38), 0.16));
  sheenGrad.addColorStop(1, rgba(deep, 0));
  ctx.fillStyle = sheenGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR * 1.04, 0, Math.PI * 2);
  ctx.fill();

  // Barevné světelné body u špiček květů
  const beadCount = Math.max(5, Math.round(config.petals));
  const beadRadius = Math.max(2.3, minDim * 0.009);
  for (let i = 0; i < beadCount; i += 1) {
    const angle = rotationPrimary + (i * Math.PI * 2) / beadCount;
    const x = cx + Math.cos(angle) * outerR * 0.95;
    const y = cy + Math.sin(angle) * outerR * 0.95;
    const beadTint = i % 2 === 0 ? primary : alt;

    const halo = ctx.createRadialGradient(x, y, 0, x, y, beadRadius * 3.4);
    halo.addColorStop(0, rgba(mixRgb(beadTint, light, 0.32), 0.72));
    halo.addColorStop(0.5, rgba(beadTint, 0.34));
    halo.addColorStop(1, rgba(deep, 0));

    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, beadRadius * 3.4, 0, Math.PI * 2);
    ctx.fill();

    const bloomX = cx + Math.cos(angle) * outerR * 1.06;
    const bloomY = cy + Math.sin(angle) * outerR * 1.06;
    ctx.fillStyle = rgba(beadTint, 0.44);
    ctx.beginPath();
    ctx.arc(bloomX, bloomY, Math.max(1.2, minDim * 0.004), 0, Math.PI * 2);
    ctx.fill();
  }

  // Jemná barevná smítka s plynulou světelnou stopou
  for (let m = 0; m < 12; m += 1) {
    const orbitR = outerR * (0.28 + ((m * 0.068) % 0.62));
    const speed = (m % 2 === 0 ? 1 : -1) * (0.07 + m * 0.011);
    const angle = elapsedSeconds * speed + m * 0.95;
    const mx = cx + Math.cos(angle) * orbitR;
    const my = cy + Math.sin(angle) * orbitR;
    const trailSpan = speed > 0 ? -0.14 : 0.14;
    const moteTint = m % 3 === 0 ? alt : m % 3 === 1 ? primary : light;

    ctx.strokeStyle = rgba(moteTint, 0.28);
    ctx.lineWidth = Math.max(0.8, minDim * 0.0024);
    ctx.beginPath();
    ctx.arc(cx, cy, orbitR, angle + Math.min(0, trailSpan), angle + Math.max(0, trailSpan));
    ctx.stroke();

    ctx.fillStyle = rgba(moteTint, 0.66);
    ctx.beginPath();
    ctx.arc(mx, my, Math.max(1.3, minDim * 0.0042), 0, Math.PI * 2);
    ctx.fill();
  }

  // Dvojitá jemná barevná vlna ozvěny po stisku tlačítka
  for (const ripple of ripples) {
    const age = elapsedSeconds - ripple.bornAt;
    if (age < 0 || age > 2.2) {
      continue;
    }
    const progress = age / 2.2;
    const radius = outerR * (0.14 + progress * 0.96);
    const alpha = (1 - progress) * 0.56;
    const tint = mixRgb(ripple.rgb, primary, 0.35);

    ctx.strokeStyle = rgba(tint, alpha);
    ctx.lineWidth = Math.max(1.1, (1 - progress) * minDim * 0.0054);
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = rgba(mixRgb(ripple.rgb, alt, 0.45), alpha * 0.5);
    ctx.lineWidth = Math.max(0.75, (1 - progress) * minDim * 0.0026);
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(2, radius * 0.86), 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Syté vícevrstvé křišťálové jádro mandaly (bez bílé barvy)
  const coreRadius = Math.max(15, minDim * 0.085);
  const coreOuter = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreRadius);
  coreOuter.addColorStop(0, rgba(alt, 0.92));
  coreOuter.addColorStop(0.36, rgba(primary, 0.78));
  coreOuter.addColorStop(0.72, rgba(secondary, 0.42));
  coreOuter.addColorStop(1, rgba(deep, 0));
  ctx.fillStyle = coreOuter;
  ctx.beginPath();
  ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2);
  ctx.fill();

  const innerGemR = Math.max(5, minDim * 0.028);
  const gemGrad = ctx.createRadialGradient(cx - innerGemR * 0.25, cy - innerGemR * 0.25, 0, cx, cy, innerGemR);
  gemGrad.addColorStop(0, rgba(light, 0.88));
  gemGrad.addColorStop(0.55, rgba(primary, 0.92));
  gemGrad.addColorStop(1, rgba(deep, 0.88));
  ctx.fillStyle = gemGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, innerGemR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = rgba(light, 0.58);
  ctx.lineWidth = Math.max(0.9, minDim * 0.0025);
  ctx.stroke();

  ctx.restore();
}
