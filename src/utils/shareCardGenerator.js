import { getDisplayDomain } from '../config/siteConfig.js';

function wrapCanvasText(ctx, text, maxWidth, maxLines = 5) {
  const words = (text || '').split(/\s+/);
  const lines = [];
  let currentLine = '';

  for (let i = 0; i < words.length; i++) {
    const testLine = currentLine ? `${currentLine} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = words[i];
      if (lines.length >= maxLines - 1) {
        const remaining = words.slice(i).join(' ');
        let truncated = remaining;
        while (ctx.measureText(truncated + '…').width > maxWidth && truncated.length > 3) {
          truncated = truncated.slice(0, -1).trim();
        }
        currentLine = remaining.length > truncated.length ? `${truncated}…` : remaining;
        break;
      }
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Genera tarjeta HD (Historia 9:16 o Post 4:5) con la nueva jerarquía visual:
 * 1) "Cuando nací, EE. UU. ejecutaba:" (protagonista)
 * 2) Nombre de la Operación (AÚN MÁS GRANDE, elemento principal)
 * 3) Bandera y país intervenido en segundo plano
 */
export async function generateHoroscopeCardImage(result, format = 'story') {
  const isStory = format === 'story';
  const W = 1080;
  const H = isStory ? 1920 : 1350;

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Fondo nocturno astral
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.3, 40, W * 0.5, H * 0.5, H * 0.85);
  bg.addColorStop(0, '#161430');
  bg.addColorStop(0.55, '#0a0c1a');
  bg.addColorStop(1, '#05060c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Estrellas suaves
  for (let i = 0; i < 70; i++) {
    const sx = ((i * 197 + 53) % (W - 100)) + 50;
    const sy = ((i * 283 + 89) % (H - 100)) + 50;
    ctx.fillStyle = i % 4 === 0 ? 'rgba(229, 184, 92, 0.55)' : 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.arc(sx, sy, (i % 2) + 1, 0, Math.PI * 2);
    ctx.fill();
  }

  const { primaryConflict, sittingPresident, tacticalHouse } = result;

  // Círculo astral + Bandera gigante difuminada en SEGUNDO PLANO (marca de agua de fondo)
  const heroCenterY = isStory ? 470 : 355;
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(W / 2, heroCenterY, isStory ? 235 : 185, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.globalAlpha = 0.08;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = isStory ? '260px sans-serif' : '210px sans-serif';
  ctx.fillText(primaryConflict.flag || '🦅', W / 2, heroCenterY);
  ctx.restore();

  // Marco dorado
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.5)';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 44, 44, W - 88, H - 88, 28);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Encabezado + Fecha y Hora
  let y = isStory ? 130 : 100;
  ctx.fillStyle = '#e5b85c';
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.fillText('✦ ORÁCULO DEL PENTÁGONO ✦', W / 2, y);

  y += isStory ? 52 : 42;
  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${result.input.formattedBirthDate} · ${result.input.birthTime} hs`, W / 2, y);

  // 1. Protagonista inicial: "Cuando nací, EE. UU. ejecutaba:"
  y = isStory ? 335 : 245;
  ctx.fillStyle = '#fca5a5';
  ctx.font = isStory ? '700 36px "Plus Jakarta Sans", sans-serif' : '700 31px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Cuando nací, EE. UU. ejecutaba:', W / 2, y);

  // 2. MÁS GRANDE QUE ESO: Nombre de la Operación
  y += isStory ? 90 : 72;
  ctx.fillStyle = '#fff8e7';
  const opUpper = primaryConflict.operation.toUpperCase();
  const baseOpSize = opUpper.length > 30 ? (isStory ? 54 : 46) : isStory ? 66 : 54;
  ctx.font = `800 ${baseOpSize}px "Cinzel", serif`;
  const opLines = wrapCanvasText(ctx, opUpper, W - 150, 3);
  opLines.forEach((line) => {
    ctx.fillText(line, W / 2, y);
    y += isStory ? 72 : 58;
  });

  // 3. EN SEGUNDO PLANO: Bandera y nombre del país intervenido
  y += isStory ? 14 : 8;
  const secondPlaneText = `${primaryConflict.flag || ''}  País intervenido: ${primaryConflict.country}`.trim();
  ctx.font = isStory ? '500 25px "Plus Jakarta Sans", sans-serif' : '500 22px "Plus Jakarta Sans", sans-serif';
  const pillW = Math.min(W - 160, ctx.measureText(secondPlaneText).width + 54);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
  drawRoundedRect(ctx, (W - pillW) / 2, y - 24, pillW, 48, 24);
  ctx.fill();
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = '#cbd5e1';
  ctx.fillText(secondPlaneText, W / 2, y + 1);

  // Línea de Ascendente + Presidente
  y += isStory ? 66 : 48;
  const shortAsc = tacticalHouse.ascendant.split('(')[0].trim();
  ctx.fillStyle = '#e5b85c';
  ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Ascendente (${result.input.birthTime}): ${shortAsc}  ·  Casa Blanca: ${sittingPresident.name}`, W / 2, y);

  // Caja 1: Sátira Horóscopo
  y += isStory ? 60 : 40;
  const quoteH = isStory ? 280 : 195;
  ctx.fillStyle = 'rgba(229, 184, 92, 0.09)';
  drawRoundedRect(ctx, 84, y, W - 168, quoteH, 22);
  ctx.fill();
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#f8dfa1';
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillText(`🔮 SIGNO: ${primaryConflict.archetype.toUpperCase()}`, W / 2, y + 40);

  ctx.fillStyle = '#ffffff';
  ctx.font = isStory
    ? 'italic 600 32px "Cormorant Garamond", serif'
    : 'italic 600 26px "Cormorant Garamond", serif';
  const quoteLines = wrapCanvasText(ctx, `“${primaryConflict.horoscopeSatire}”`, W - 230, isStory ? 4 : 3);
  let qy = y + (isStory ? 96 : 80);
  quoteLines.forEach((line) => {
    ctx.fillText(line, W / 2, qy);
    qy += isStory ? 42 : 34;
  });

  // Caja 2: Dato Histórico Real
  y += quoteH + (isStory ? 34 : 20);
  const histH = isStory ? 265 : 165;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
  drawRoundedRect(ctx, 84, y, W - 168, histH, 22);
  ctx.fill();
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
  ctx.stroke();

  ctx.fillStyle = '#93c5fd';
  ctx.font = '600 19px "JetBrains Mono", monospace';
  ctx.fillText('📂 HISTORIA REAL VERIFICADA', W / 2, y + 36);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = isStory ? '400 24px "Plus Jakarta Sans", sans-serif' : '400 20px "Plus Jakarta Sans", sans-serif';
  const histLines = wrapCanvasText(ctx, primaryConflict.summary, W - 230, isStory ? 4 : 3);
  let hy = y + (isStory ? 84 : 70);
  histLines.forEach((line) => {
    ctx.fillText(line, W / 2, hy);
    hy += isStory ? 36 : 28;
  });

  // Footer con link de la web
  const footerH = isStory ? 128 : 100;
  const footerY = H - 82 - footerH;
  ctx.fillStyle = 'rgba(229, 184, 92, 0.22)';
  drawRoundedRect(ctx, 84, footerY, W - 168, footerH, 20);
  ctx.fill();
  ctx.strokeStyle = '#e5b85c';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#fef3c7';
  ctx.font = isStory ? '600 21px "Plus Jakarta Sans", sans-serif' : '600 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('DESCUBRE EL TUYO EN:', W / 2, footerY + (isStory ? 42 : 33));

  const domainLabel = getDisplayDomain();
  let urlSize = isStory ? 30 : 25;
  ctx.font = `700 ${urlSize}px "JetBrains Mono", monospace`;
  while (ctx.measureText(domainLabel).width > W - 220 && urlSize > 17) {
    urlSize -= 1;
    ctx.font = `700 ${urlSize}px "JetBrains Mono", monospace`;
  }
  ctx.fillStyle = '#ffffff';
  ctx.fillText(domainLabel, W / 2, footerY + (isStory ? 88 : 70));

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  return { dataUrl, blob };
}
