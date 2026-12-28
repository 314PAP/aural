import type { MandalaConfig } from '../data/groundingTypes';
import { blendRgb, fieldRgba } from './ambientFieldRenderer';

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

    const blend = 0.5 + 0.5 * Math.sin(i * 1.45);
    const petalMid = blendRgb(colorA, colorB, blend);
    const petalTip = blendRgb(petalMid, colorEdge, 0.42);

    const grad = ctx.createLinearGradient(baseX, baseY, tipX, tipY);
    grad.addColorStop(0, fieldRgba(colorDeep, fillAlpha * 0.72));
    grad.addColorStop(0.45, fieldRgba(colorA, fillAlpha * 0.88));
    grad.addColorStop(0.78, fieldRgba(petalMid, fillAlpha * 0.94));
    grad.addColorStop(1, fieldRgba(petalTip, fillAlpha * 0.85));

    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.quadraticCurveTo(leftCtrlX, leftCtrlY, tipX, tipY);
    ctx.quadraticCurveTo(rightCtrlX, rightCtrlY, baseX, baseY);
    ctx.closePath();

    ctx.fillStyle = grad;
    ctx.fill();

    ctx.strokeStyle = fieldRgba(blendRgb(colorEdge, petalMid, 0.35), strokeAlpha);
    ctx.lineWidth = lineWidth;
    ctx.stroke();

    if (withFiligree) {
      const innerTip = innerR + (outerR - innerR) * 0.82;
      ctx.strokeStyle = fieldRgba(colorEdge, strokeAlpha * 0.42);
      ctx.lineWidth = Math.max(0.6, lineWidth * 0.5);
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.lineTo(cx + Math.cos(angle) * innerTip, cy + Math.sin(angle) * innerTip);
      ctx.stroke();

      const jewelR = innerR + (outerR - innerR) * 0.56;
      const jx = cx + Math.cos(angle) * jewelR;
      const jy = cy + Math.sin(angle) * jewelR;
      ctx.fillStyle = fieldRgba(blendRgb(colorB, colorEdge, 0.4), strokeAlpha * 0.72);
      ctx.beginPath();
      ctx.arc(jx, jy, Math.max(1.2, lineWidth * 0.95), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawPetalSet(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  mandalaSize: number,
  innerR: number,
  outerR: number,
  shapeConfig: MandalaConfig,
  colorConfig: MandalaConfig,
  rotationPrimary: number,
  rotationSecondary: number,
  alphaWeight: number,
): void {
  if (alphaWeight <= 0.01) {
    return;
  }

  const primary = colorConfig.primaryRgb;
  const secondary = colorConfig.secondaryRgb;
  const alt = colorConfig.accentAltRgb;
  const deep = colorConfig.deepRgb;
  const light = colorConfig.highlightRgb;

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alphaWeight));

  drawShadedPetalLayer(
    ctx,
    cx,
    cy,
    shapeConfig.petals,
    innerR * 1.05,
    outerR * 1.03,
    Math.min(0.95, shapeConfig.curvature + 0.22),
    rotationPrimary * 0.5,
    secondary,
    deep,
    deep,
    blendRgb(secondary, alt, 0.48),
    0.4,
    0.34,
    Math.max(0.9, mandalaSize * 0.0025),
    false,
  );

  drawShadedPetalLayer(
    ctx,
    cx,
    cy,
    shapeConfig.petals,
    innerR * 1.15,
    outerR * 0.94,
    shapeConfig.curvature,
    rotationPrimary,
    primary,
    alt,
    secondary,
    light,
    0.66,
    0.44,
    Math.max(1.2, mandalaSize * 0.0032),
    true,
  );

  drawShadedPetalLayer(
    ctx,
    cx,
    cy,
    Math.max(4, shapeConfig.petals),
    innerR * 0.74,
    outerR * 0.71,
    Math.min(0.92, shapeConfig.curvature + 0.1),
    rotationSecondary + Math.PI / Math.max(4, Math.round(shapeConfig.petals)),
    alt,
    primary,
    deep,
    blendRgb(alt, light, 0.35),
    0.62,
    0.48,
    Math.max(1.1, mandalaSize * 0.0028),
    true,
  );

  drawShadedPetalLayer(
    ctx,
    cx,
    cy,
    Math.max(4, shapeConfig.petals),
    innerR * 0.22,
    outerR * 0.44,
    Math.max(0.28, shapeConfig.curvature - 0.12),
    rotationPrimary * 0.78,
    secondary,
    blendRgb(primary, alt, 0.52),
    deep,
    light,
    0.72,
    0.58,
    Math.max(1.1, mandalaSize * 0.0026),
    false,
  );

  // Špičkové zářivé uzly na koncích lístků
  const beadCount = Math.max(5, Math.round(shapeConfig.petals));
  const beadRadius = Math.max(2.3, mandalaSize * 0.009);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < beadCount; i += 1) {
    const angle = rotationPrimary + (i * Math.PI * 2) / beadCount;
    const x = cx + Math.cos(angle) * outerR * 0.95;
    const y = cy + Math.sin(angle) * outerR * 0.95;
    const beadTint = i % 2 === 0 ? primary : alt;

    const halo = ctx.createRadialGradient(x, y, 0, x, y, beadRadius * 3.3);
    halo.addColorStop(0, fieldRgba(blendRgb(beadTint, light, 0.32), 0.72));
    halo.addColorStop(0.5, fieldRgba(beadTint, 0.32));
    halo.addColorStop(1, fieldRgba(deep, 0));

    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, beadRadius * 3.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.restore();
}

export function drawMandalaFrame(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  mandalaSize: number,
  fromConfig: MandalaConfig,
  toConfig: MandalaConfig,
  colorConfig: MandalaConfig,
  blendProgress: number,
  rotationPrimary: number,
  rotationSecondary: number,
  elapsedSeconds: number,
): void {
  const outerR = mandalaSize * colorConfig.outerRadiusRatio * 1.06;
  const innerR = mandalaSize * colorConfig.innerRadiusRatio * 0.42;
  const primary = colorConfig.primaryRgb;
  const secondary = colorConfig.secondaryRgb;
  const alt = colorConfig.accentAltRgb;
  const deep = colorConfig.deepRgb;
  const light = colorConfig.highlightRgb;

  ctx.save();
  ctx.globalCompositeOperation = 'source-over';

  const aura = ctx.createRadialGradient(cx, cy, mandalaSize * 0.02, cx, cy, mandalaSize * 0.52);
  aura.addColorStop(0, fieldRgba(secondary, 0.34));
  aura.addColorStop(0.3, fieldRgba(primary, 0.2));
  aura.addColorStop(0.62, fieldRgba(deep, 0.14));
  aura.addColorStop(1, fieldRgba(deep, 0));
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(cx, cy, mandalaSize * 0.52, 0, Math.PI * 2);
  ctx.fill();

  // Plynulé prolnutí odcházející a přicházející mandaly bez skoku v počtu lístků
  if (blendProgress < 0.995) {
    drawPetalSet(
      ctx,
      cx,
      cy,
      mandalaSize,
      innerR,
      outerR * (1 + blendProgress * 0.06),
      fromConfig,
      colorConfig,
      rotationPrimary - blendProgress * 0.22,
      rotationSecondary + blendProgress * 0.18,
      1 - blendProgress,
    );
  }
  drawPetalSet(
    ctx,
    cx,
    cy,
    mandalaSize,
    innerR,
    outerR * (0.94 + blendProgress * 0.06),
    toConfig,
    colorConfig,
    rotationPrimary,
    rotationSecondary,
    blendProgress,
  );

  // Pomalý klouzavý lom světla pod skleněnou deskou
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const sheenAngle = elapsedSeconds * 0.2;
  const sx = cx + Math.cos(sheenAngle) * outerR * 0.42;
  const sy = cy + Math.sin(sheenAngle) * outerR * 0.42;
  const sheenGrad = ctx.createRadialGradient(sx, sy, 0, sx, sy, outerR * 0.52);
  sheenGrad.addColorStop(0, fieldRgba(blendRgb(alt, light, 0.36), 0.15));
  sheenGrad.addColorStop(1, fieldRgba(deep, 0));
  ctx.fillStyle = sheenGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR * 1.04, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Posvátná krystalová mřížka spojující vnitřní okvětí
  const ringR = Math.max(24, mandalaSize * 0.195);
  const latticePoints = Math.max(6, Math.round(toConfig.petals));
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.strokeStyle = fieldRgba(blendRgb(primary, light, 0.25), 0.24);
  ctx.lineWidth = Math.max(0.85, mandalaSize * 0.0024);
  ctx.beginPath();
  ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = fieldRgba(alt, 0.2);
  ctx.beginPath();
  for (let i = 0; i < latticePoints; i += 1) {
    const a1 = rotationSecondary * 0.5 + (i * Math.PI * 2) / latticePoints;
    const a2 = rotationSecondary * 0.5 + (((i + 2) % latticePoints) * Math.PI * 2) / latticePoints;
    ctx.moveTo(cx + Math.cos(a1) * ringR, cy + Math.sin(a1) * ringR);
    ctx.lineTo(cx + Math.cos(a2) * ringR, cy + Math.sin(a2) * ringR);
  }
  ctx.stroke();
  ctx.restore();

  // Syté vícevrstvé křišťálové jádro mandaly (bez bílé)
  const coreRadius = Math.max(15, mandalaSize * 0.088);
  const coreOuter = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreRadius);
  coreOuter.addColorStop(0, fieldRgba(alt, 0.94));
  coreOuter.addColorStop(0.36, fieldRgba(primary, 0.8));
  coreOuter.addColorStop(0.72, fieldRgba(secondary, 0.44));
  coreOuter.addColorStop(1, fieldRgba(deep, 0));
  ctx.fillStyle = coreOuter;
  ctx.beginPath();
  ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2);
  ctx.fill();

  const innerGemR = Math.max(5, mandalaSize * 0.028);
  const gemGrad = ctx.createRadialGradient(
    cx - innerGemR * 0.25,
    cy - innerGemR * 0.25,
    0,
    cx,
    cy,
    innerGemR,
  );
  gemGrad.addColorStop(0, fieldRgba(light, 0.88));
  gemGrad.addColorStop(0.55, fieldRgba(primary, 0.92));
  gemGrad.addColorStop(1, fieldRgba(deep, 0.88));
  ctx.fillStyle = gemGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, innerGemR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = fieldRgba(light, 0.58);
  ctx.lineWidth = Math.max(0.9, mandalaSize * 0.0025);
  ctx.stroke();

  ctx.restore();
}
