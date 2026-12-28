import type { MandalaConfig } from '../data/groundingTypes';

export interface NoteRipple {
  bornAt: number;
  rgb: [number, number, number];
}

function rgba(rgb: [number, number, number], alpha: number): string {
  return `rgba(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}, ${alpha.toFixed(3)})`;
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

function drawLuminousPetalLayer(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  count: number,
  innerR: number,
  outerR: number,
  curvature: number,
  rotationRad: number,
  colorMain: [number, number, number],
  colorDeep: [number, number, number],
  colorHighlight: [number, number, number],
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

    const grad = ctx.createLinearGradient(baseX, baseY, tipX, tipY);
    grad.addColorStop(0, rgba(colorDeep, fillAlpha * 0.28));
    grad.addColorStop(0.55, rgba(colorMain, fillAlpha * 0.84));
    grad.addColorStop(1, rgba(colorHighlight, fillAlpha * 1.24));

    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.quadraticCurveTo(leftCtrlX, leftCtrlY, tipX, tipY);
    ctx.quadraticCurveTo(rightCtrlX, rightCtrlY, baseX, baseY);
    ctx.closePath();

    ctx.fillStyle = grad;
    ctx.fill();

    ctx.strokeStyle = rgba(colorHighlight, strokeAlpha);
    ctx.lineWidth = lineWidth;
    ctx.stroke();

    if (withFiligree) {
      const innerTip = innerR + (outerR - innerR) * 0.84;
      ctx.strokeStyle = rgba(colorHighlight, strokeAlpha * 0.44);
      ctx.lineWidth = Math.max(0.6, lineWidth * 0.52);
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.lineTo(cx + Math.cos(angle) * innerTip, cy + Math.sin(angle) * innerTip);
      ctx.stroke();

      // Jemný křišťálový uzel uvnitř žilky lístku
      const jewelR = innerR + (outerR - innerR) * 0.56;
      const jx = cx + Math.cos(angle) * jewelR;
      const jy = cy + Math.sin(angle) * jewelR;
      ctx.fillStyle = rgba(colorHighlight, strokeAlpha * 0.58);
      ctx.beginPath();
      ctx.arc(jx, jy, Math.max(1.1, lineWidth * 0.9), 0, Math.PI * 2);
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
  const deep = config.secondaryRgb;
  const light = config.highlightRgb;

  ctx.save();
  // Světelná aditivní vrstva pod sklem — pozadí posvátné geometrie čistě prosvítá
  ctx.globalCompositeOperation = 'lighter';

  // Měkká záře mandaly bez tmavého kruhu nebo okraje
  const aura = ctx.createRadialGradient(cx, cy, minDim * 0.01, cx, cy, minDim * 0.5);
  aura.addColorStop(0, rgba(light, 0.36));
  aura.addColorStop(0.28, rgba(primary, 0.18));
  aura.addColorStop(0.62, rgba(deep, 0.08));
  aura.addColorStop(1, rgba(deep, 0));
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(cx, cy, minDim * 0.5, 0, Math.PI * 2);
  ctx.fill();

  // Pomalý světelný odlesk klouzající uvnitř květu pod sklem
  const sheenAngle = elapsedSeconds * 0.2;
  const sx = cx + Math.cos(sheenAngle) * outerR * 0.44;
  const sy = cy + Math.sin(sheenAngle) * outerR * 0.44;
  const sheenGrad = ctx.createRadialGradient(sx, sy, 0, sx, sy, outerR * 0.54);
  sheenGrad.addColorStop(0, rgba(light, 0.2));
  sheenGrad.addColorStop(1, rgba(deep, 0));
  ctx.fillStyle = sheenGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR * 1.04, 0, Math.PI * 2);
  ctx.fill();

  // Zadní světelná aura lístků (bez pomocné geometrie — jen globální posvátná geometrie v pozadí)
  drawLuminousPetalLayer(
    ctx,
    cx,
    cy,
    config.petals,
    innerR * 1.05,
    outerR * 1.02,
    Math.min(0.95, config.curvature + 0.22),
    rotationPrimary * 0.5,
    deep,
    deep,
    primary,
    0.28,
    0.17,
    Math.max(0.9, minDim * 0.0024),
    false,
  );

  // Hlavní průsvitné světelné lístky s křišťálovým uzlem
  drawLuminousPetalLayer(
    ctx,
    cx,
    cy,
    config.petals,
    innerR * 1.18,
    outerR * 0.94,
    config.curvature,
    rotationPrimary,
    primary,
    deep,
    light,
    0.76,
    0.26,
    Math.max(1.2, minDim * 0.0032),
    true,
  );

  // Protiběžná vnitřní vrstva tvořící optickou hloubku pod sklem
  drawLuminousPetalLayer(
    ctx,
    cx,
    cy,
    Math.max(4, config.petals),
    innerR * 0.78,
    outerR * 0.71,
    Math.min(0.92, config.curvature + 0.1),
    rotationSecondary + Math.PI / Math.max(4, Math.round(config.petals)),
    mixRgb(primary, light, 0.36),
    deep,
    light,
    0.7,
    0.26,
    Math.max(1.1, minDim * 0.0028),
    true,
  );

  // Vnitřní světelná růžice kolem jádra
  drawLuminousPetalLayer(
    ctx,
    cx,
    cy,
    Math.max(4, config.petals),
    innerR * 0.26,
    outerR * 0.43,
    Math.max(0.28, config.curvature - 0.12),
    rotationPrimary * 0.76,
    light,
    primary,
    light,
    0.82,
    0.36,
    Math.max(1.1, minDim * 0.0026),
    false,
  );

  // Světelné body a jemné harmonické odlesky vně špiček květů
  const beadCount = Math.max(5, Math.round(config.petals));
  const beadRadius = Math.max(2.3, minDim * 0.009);
  for (let i = 0; i < beadCount; i += 1) {
    const angle = rotationPrimary + (i * Math.PI * 2) / beadCount;
    const x = cx + Math.cos(angle) * outerR * 0.95;
    const y = cy + Math.sin(angle) * outerR * 0.95;

    const halo = ctx.createRadialGradient(x, y, 0, x, y, beadRadius * 3.8);
    halo.addColorStop(0, rgba(light, 0.92));
    halo.addColorStop(0.45, rgba(primary, 0.46));
    halo.addColorStop(1, rgba(deep, 0));

    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, beadRadius * 3.8, 0, Math.PI * 2);
    ctx.fill();

    const bloomX = cx + Math.cos(angle) * outerR * 1.07;
    const bloomY = cy + Math.sin(angle) * outerR * 1.07;
    ctx.fillStyle = rgba(light, 0.36);
    ctx.beginPath();
    ctx.arc(bloomX, bloomY, Math.max(1.1, minDim * 0.0038), 0, Math.PI * 2);
    ctx.fill();
  }

  // Jemná světelná smítka s plynulou světelnou stopou uvnitř obrazu
  for (let m = 0; m < 12; m += 1) {
    const orbitR = outerR * (0.28 + ((m * 0.068) % 0.62));
    const speed = (m % 2 === 0 ? 1 : -1) * (0.07 + m * 0.011);
    const angle = elapsedSeconds * speed + m * 0.95;
    const mx = cx + Math.cos(angle) * orbitR;
    const my = cy + Math.sin(angle) * orbitR;
    const trailSpan = speed > 0 ? -0.14 : 0.14;

    ctx.strokeStyle = rgba(primary, 0.24);
    ctx.lineWidth = Math.max(0.8, minDim * 0.0024);
    ctx.beginPath();
    ctx.arc(cx, cy, orbitR, angle + Math.min(0, trailSpan), angle + Math.max(0, trailSpan));
    ctx.stroke();

    ctx.fillStyle = rgba(light, 0.54);
    ctx.beginPath();
    ctx.arc(mx, my, Math.max(1.25, minDim * 0.004), 0, Math.PI * 2);
    ctx.fill();
  }

  // Dvojitá jemná světelná vlna ozvěny po stisku tlačítka
  for (const ripple of ripples) {
    const age = elapsedSeconds - ripple.bornAt;
    if (age < 0 || age > 2.2) {
      continue;
    }
    const progress = age / 2.2;
    const radius = outerR * (0.14 + progress * 0.96);
    const alpha = (1 - progress) * 0.58;
    const tint = mixRgb(ripple.rgb, light, 0.44);

    ctx.strokeStyle = rgba(tint, alpha);
    ctx.lineWidth = Math.max(1, (1 - progress) * minDim * 0.0052);
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = rgba(light, alpha * 0.48);
    ctx.lineWidth = Math.max(0.7, (1 - progress) * minDim * 0.0025);
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(2, radius * 0.86), 0, Math.PI * 2);
    ctx.stroke();
  }

  // Zářivé vícevrstvé jádro mandaly (bez bílé a bez hranatého rámu)
  const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(14, minDim * 0.088));
  coreGlow.addColorStop(0, rgba(light, 0.95));
  coreGlow.addColorStop(0.32, rgba(primary, 0.56));
  coreGlow.addColorStop(0.68, rgba(deep, 0.18));
  coreGlow.addColorStop(1, rgba(deep, 0));
  ctx.fillStyle = coreGlow;
  ctx.beginPath();
  ctx.arc(cx, cy, Math.max(14, minDim * 0.088), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}
