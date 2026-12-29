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
 * Genera una imagen limpia y fácil de leer para Historia (9:16) o Post (4:5).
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

  // Fondo nocturno limpio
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

  // Círculo astral sutil
  const circleY = isStory ? 520 : 380;
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.18)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(W / 2, circleY, isStory ? 230 : 185, 0, Math.PI * 2);
  ctx.stroke();

  // Marco dorado limpio
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.5)';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 44, 44, W - 88, H - 88, 28);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Encabezado
  let y = isStory ? 135 : 105;
  ctx.fillStyle = '#e5b85c';
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.fillText('✦ ORÁCULO DEL PENTÁGONO ✦', W / 2, y);

  y += isStory ? 56 : 46;
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${result.input.formattedBirthDate} · ${result.input.birthTime} hs`, W / 2, y);

  // Bandera + País
  const { primaryConflict, sittingPresident, tacticalHouse } = result;
  y = isStory ? 405 : 285;
  ctx.font = isStory ? '108px sans-serif' : '84px sans-serif';
  ctx.fillText(primaryConflict.flag || '🦅', W / 2, y);

  y += isStory ? 96 : 74;
  ctx.fillStyle = '#f87171';
  ctx.font = '600 21px "JetBrains Mono", monospace';
  ctx.fillText('CUANDO NACÍ, EE. UU. ATACABA / INTERVENÍA EN:', W / 2, y);

  y += isStory ? 74 : 60;
  ctx.fillStyle = '#fff8e7';
  ctx.font = isStory ? '800 66px "Cinzel", serif' : '800 54px "Cinzel", serif';
  const countryLines = wrapCanvasText(ctx, primaryConflict.country.toUpperCase(), W - 160, 2);
  countryLines.forEach((line) => {
    ctx.fillText(line, W / 2, y);
    y += isStory ? 74 : 60;
  });

  ctx.fillStyle = '#e5b85c';
  ctx.font = isStory ? '600 31px "Cormorant Garamond", serif' : '600 27px "Cormorant Garamond", serif';
  const opLines = wrapCanvasText(ctx, primaryConflict.operation, W - 170, 2);
  opLines.forEach((line) => {
    ctx.fillText(line, W / 2, y);
    y += isStory ? 38 : 32;
  });

  // Línea de Ascendente + Presidente
  y += isStory ? 26 : 16;
  const shortAsc = tacticalHouse.ascendant.split('(')[0].trim();
  ctx.fillStyle = '#f8dfa1';
  ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Ascendente: ${shortAsc}  ·  Presidente: ${sittingPresident.name}`, W / 2, y);

  // Caja 1: Sátira Horóscopo
  y += isStory ? 66 : 42;
  const quoteH = isStory ? 275 : 195;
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
    : 'italic 600 27px "Cormorant Garamond", serif';
  const quoteLines = wrapCanvasText(ctx, `“${primaryConflict.horoscopeSatire}”`, W - 230, isStory ? 4 : 3);
  let qy = y + (isStory ? 96 : 82);
  quoteLines.forEach((line) => {
    ctx.fillText(line, W / 2, qy);
    qy += isStory ? 42 : 34;
  });

  // Caja 2: Dato Histórico Real (en Story completo, en Post resumido)
  y += quoteH + (isStory ? 36 : 22);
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
  ctx.font = isStory ? '400 24px "Plus Jakarta Sans", sans-serif' : '400 21px "Plus Jakarta Sans", sans-serif';
  const histLines = wrapCanvasText(ctx, primaryConflict.summary, W - 230, isStory ? 4 : 3);
  let hy = y + (isStory ? 84 : 72);
  histLines.forEach((line) => {
    ctx.fillText(line, W / 2, hy);
    hy += isStory ? 36 : 29;
  });

  // Footer con link de la web
  const footerH = isStory ? 130 : 104;
  const footerY = H - 84 - footerH;
  ctx.fillStyle = 'rgba(229, 184, 92, 0.22)';
  drawRoundedRect(ctx, 84, footerY, W - 168, footerH, 20);
  ctx.fill();
  ctx.strokeStyle = '#e5b85c';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#fef3c7';
  ctx.font = isStory ? '600 21px "Plus Jakarta Sans", sans-serif' : '600 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('DESCUBRE EL TUYO EN:', W / 2, footerY + (isStory ? 42 : 34));

  const domainLabel = getDisplayDomain();
  let urlSize = isStory ? 30 : 25;
  ctx.font = `700 ${urlSize}px "JetBrains Mono", monospace`;
  while (ctx.measureText(domainLabel).width > W - 220 && urlSize > 17) {
    urlSize -= 1;
    ctx.font = `700 ${urlSize}px "JetBrains Mono", monospace`;
  }
  ctx.fillStyle = '#ffffff';
  ctx.fillText(domainLabel, W / 2, footerY + (isStory ? 88 : 72));

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  return { dataUrl, blob };
}
