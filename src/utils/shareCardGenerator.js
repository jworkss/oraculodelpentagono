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
 * Genera tarjeta HD (Historia 9:16 o Post 4:5) respetando la jerarquía sutil 1 -> 2 -> 3:
 * 1) Cuando nací, Estados Unidos atacaba / intervenía:
 * 2) *País*
 * 3) Operación (cambio sutil respecto al País)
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

  const bg = ctx.createRadialGradient(W * 0.5, H * 0.28, 40, W * 0.5, H * 0.5, H * 0.85);
  bg.addColorStop(0, '#161430');
  bg.addColorStop(0.55, '#0a0c1a');
  bg.addColorStop(1, '#05060c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 70; i++) {
    const sx = ((i * 197 + 53) % (W - 100)) + 50;
    const sy = ((i * 283 + 89) % (H - 100)) + 50;
    ctx.fillStyle = i % 4 === 0 ? 'rgba(229, 184, 92, 0.55)' : 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.arc(sx, sy, (i % 2) + 1, 0, Math.PI * 2);
    ctx.fill();
  }

  const { primaryConflict, politicalAscendant, powerFranja, satireReading } = result;
  const actionVerb = primaryConflict.verb || 'atacaba / intervenía en';

  // Círculo astral decorativo sutil
  const heroCenterY = isStory ? 395 : 300;
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(W / 2, heroCenterY, isStory ? 225 : 175, 0, Math.PI * 2);
  ctx.stroke();

  // Marco dorado
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.5)';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 44, 44, W - 88, H - 88, 28);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Encabezado + Fecha
  let y = isStory ? 120 : 96;
  ctx.fillStyle = '#e5b85c';
  ctx.font = '600 21px "JetBrains Mono", monospace';
  ctx.fillText('✦ ORÁCULO DEL PENTÁGONO ✦', W / 2, y);

  y += isStory ? 46 : 38;
  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 23px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${result.input.formattedBirthDate} · ${result.input.birthTime} hs`, W / 2, y);

  // JERARQUÍA 1: Cuando nací, Estados Unidos atacaba / intervenía:
  y = isStory ? 265 : 198;
  ctx.fillStyle = '#fca5a5';
  ctx.font = isStory ? '800 44px "Plus Jakarta Sans", sans-serif' : '800 37px "Plus Jakarta Sans", sans-serif';
  const leadLines = wrapCanvasText(ctx, `Cuando nací, Estados Unidos ${actionVerb}:`, W - 160, 2);
  leadLines.forEach((line) => {
    ctx.fillText(line, W / 2, y);
    y += isStory ? 54 : 46;
  });

  // JERARQUÍA 2: *País* (ligeramente menor que 1, sutilmente mayor que 3)
  y += isStory ? 20 : 12;
  ctx.fillStyle = '#fff8e7';
  ctx.font = isStory ? 'italic 700 41px "Cinzel", serif' : 'italic 700 35px "Cinzel", serif';
  const countryLines = wrapCanvasText(ctx, primaryConflict.country, W - 160, 2);
  countryLines.forEach((line) => {
    ctx.fillText(line, W / 2, y);
    y += isStory ? 50 : 42;
  });

  // JERARQUÍA 3: Operación (cambio sutil respecto al País)
  y += isStory ? 10 : 6;
  ctx.fillStyle = '#e5b85c';
  ctx.font = isStory ? '600 35px "Cormorant Garamond", serif' : '600 30px "Cormorant Garamond", serif';
  const opLines = wrapCanvasText(ctx, primaryConflict.operation, W - 170, 2);
  opLines.forEach((line) => {
    ctx.fillText(line, W / 2, y);
    y += isStory ? 42 : 36;
  });

  // Ascendente (Presidente o Congreso) + Franja (Ministro / Senador)
  y += isStory ? 24 : 14;
  ctx.fillStyle = '#f8dfa1';
  ctx.font = isStory ? '600 21px "Plus Jakarta Sans", sans-serif' : '600 19px "Plus Jakarta Sans", sans-serif';
  const ascLines = wrapCanvasText(ctx, `🏛️ Ascendente: ${politicalAscendant}`, W - 170, 2);
  ascLines.forEach((l) => {
    ctx.fillText(l, W / 2, y);
    y += isStory ? 30 : 26;
  });

  ctx.fillStyle = '#cbd5e1';
  ctx.font = isStory ? '500 20px "Plus Jakarta Sans", sans-serif' : '500 18px "Plus Jakarta Sans", sans-serif';
  const franjaLines = wrapCanvasText(ctx, `🎖️ Franja: ${powerFranja}`, W - 170, 1);
  ctx.fillText(franjaLines[0] || '', W / 2, y + 4);
  y += isStory ? 48 : 34;

  // Caja 1: Sátira Horóscopo (con chiste principal + amor/ascendente)
  const quoteH = isStory ? 470 : 300;
  ctx.fillStyle = 'rgba(229, 184, 92, 0.09)';
  drawRoundedRect(ctx, 80, y, W - 160, quoteH, 22);
  ctx.fill();
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#f8dfa1';
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillText(`🔮 TU SIGNO BÉLICO: ${primaryConflict.archetype.toUpperCase()}`, W / 2, y + 38);

  ctx.fillStyle = '#ffffff';
  ctx.font = isStory
    ? 'italic 600 30px "Cormorant Garamond", serif'
    : 'italic 600 25px "Cormorant Garamond", serif';
  const quoteLines = wrapCanvasText(ctx, `“${primaryConflict.horoscopeSatire}”`, W - 220, 3);
  let qy = y + (isStory ? 90 : 78);
  quoteLines.forEach((line) => {
    ctx.fillText(line, W / 2, qy);
    qy += isStory ? 38 : 32;
  });

  // Chiste extra de Amor y Dinero en la tarjeta
  qy += isStory ? 20 : 12;
  ctx.fillStyle = '#fde68a';
  ctx.font = isStory ? '600 21px "Plus Jakarta Sans", sans-serif' : '600 18px "Plus Jakarta Sans", sans-serif';
  const loveLines = wrapCanvasText(ctx, `💘 Amor: ${satireReading.loveJoke}`, W - 220, isStory ? 3 : 2);
  loveLines.forEach((line) => {
    ctx.fillText(line, W / 2, qy);
    qy += isStory ? 31 : 25;
  });

  if (isStory) {
    qy += 14;
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
    const moneyLines = wrapCanvasText(ctx, `💸 Finanzas: ${satireReading.moneyJoke}`, W - 220, 3);
    moneyLines.forEach((line) => {
      ctx.fillText(line, W / 2, qy);
      qy += 29;
    });
  }

  // Caja 2: Dato Histórico Real
  y += quoteH + (isStory ? 30 : 18);
  const histH = isStory ? 245 : 150;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
  drawRoundedRect(ctx, 80, y, W - 160, histH, 22);
  ctx.fill();
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
  ctx.stroke();

  ctx.fillStyle = '#93c5fd';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText('📂 HISTORIA REAL VERIFICADA', W / 2, y + 34);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = isStory ? '400 23px "Plus Jakarta Sans", sans-serif' : '400 19px "Plus Jakarta Sans", sans-serif';
  const histLines = wrapCanvasText(ctx, primaryConflict.summary, W - 220, isStory ? 4 : 3);
  let hy = y + (isStory ? 78 : 66);
  histLines.forEach((line) => {
    ctx.fillText(line, W / 2, hy);
    hy += isStory ? 34 : 26;
  });

  // Footer con link de la web
  const footerH = isStory ? 122 : 96;
  const footerY = H - 76 - footerH;
  ctx.fillStyle = 'rgba(229, 184, 92, 0.22)';
  drawRoundedRect(ctx, 80, footerY, W - 160, footerH, 20);
  ctx.fill();
  ctx.strokeStyle = '#e5b85c';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#fef3c7';
  ctx.font = isStory ? '600 20px "Plus Jakarta Sans", sans-serif' : '600 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('DESCUBRE EL TUYO EN:', W / 2, footerY + (isStory ? 40 : 31));

  const domainLabel = getDisplayDomain();
  let urlSize = isStory ? 29 : 24;
  ctx.font = `700 ${urlSize}px "JetBrains Mono", monospace`;
  while (ctx.measureText(domainLabel).width > W - 220 && urlSize > 17) {
    urlSize -= 1;
    ctx.font = `700 ${urlSize}px "JetBrains Mono", monospace`;
  }
  ctx.fillStyle = '#ffffff';
  ctx.fillText(domainLabel, W / 2, footerY + (isStory ? 84 : 67));

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  return { dataUrl, blob };
}
