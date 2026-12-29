import { getDisplayDomain } from '../config/siteConfig.js';

/**
 * Envuelve texto en múltiples líneas ajustadas a maxWidth en Canvas 2D.
 */
function wrapCanvasText(ctx, text, maxWidth, maxLines = 6) {
  const words = (text || '').split(/\s+/);
  const lines = [];
  let currentLine = '';

  for (let i = 0; i < words.length; i++) {
    const testLine = currentLine ? `${currentLine} ${words[i]}` : words[i];
    const { width } = ctx.measureText(testLine);
    if (width > maxWidth && currentLine) {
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
 * Genera una tarjeta PNG de alta resolución lista para Instagram Stories / WhatsApp (9:16)
 * o Publicación de Feed de Instagram / Facebook (4:5).
 *
 * @param {Object} result Resultado de calculateWarHoroscope
 * @param {'story' | 'post'} format 'story' (1080x1920) o 'post' (1080x1350)
 * @param {Object} options { userName, customDomain }
 * @returns {Promise<{ dataUrl: string, blob: Blob }>}
 */
export async function generateHoroscopeCardImage(result, format = 'story', options = {}) {
  const isStory = format === 'story';
  const W = 1080;
  const H = isStory ? 1920 : 1350;

  if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Continuar con fuentes disponibles
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // 1. Fondo cósmico obsidiana + radar dorado
  const bgGrad = ctx.createRadialGradient(W * 0.5, H * 0.28, 60, W * 0.5, H * 0.45, H * 0.85);
  bgGrad.addColorStop(0, '#171530');
  bgGrad.addColorStop(0.45, '#0b0d1b');
  bgGrad.addColorStop(1, '#05060c');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Halo rojizo/ámbar sutil de radar táctico
  const glowGrad = ctx.createRadialGradient(W * 0.5, isStory ? 540 : 410, 20, W * 0.5, isStory ? 540 : 410, 420);
  glowGrad.addColorStop(0, 'rgba(217, 168, 78, 0.19)');
  glowGrad.addColorStop(0.55, 'rgba(185, 58, 50, 0.08)');
  glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glowGrad;
  ctx.fillRect(0, 0, W, H);

  // Estrellas deterministas
  for (let i = 0; i < 110; i++) {
    const sx = ((i * 173 + 41) % (W - 80)) + 40;
    const sy = ((i * 293 + 97) % (H - 80)) + 40;
    const sr = (i % 3) * 0.8 + 0.7;
    ctx.fillStyle = i % 5 === 0 ? 'rgba(232, 193, 112, 0.65)' : 'rgba(255, 255, 255, 0.28)';
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Círculos astrológicos y retícula de radar en el centro superior
  const wheelY = isStory ? 520 : 395;
  ctx.save();
  ctx.translate(W / 2, wheelY);
  [175, 235, 295].forEach((radius, idx) => {
    ctx.strokeStyle = idx === 1 ? 'rgba(229, 184, 92, 0.26)' : 'rgba(229, 184, 92, 0.12)';
    ctx.lineWidth = idx === 1 ? 1.8 : 1;
    if (idx === 2) ctx.setLineDash([6, 10]);
    else ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.setLineDash([]);
  // Ejes cardinales del radar
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.12)';
  ctx.beginPath();
  ctx.moveTo(-320, 0);
  ctx.lineTo(320, 0);
  ctx.moveTo(0, -320);
  ctx.lineTo(0, 320);
  ctx.stroke();
  ctx.restore();

  // 2. Marco doble estilo Tarot / Archivo Clasificado
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.55)';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 36, 36, W - 72, H - 72, 28);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(229, 184, 92, 0.22)';
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, 52, 52, W - 104, H - 104, 20);
  ctx.stroke();

  // Esquinas ornamentales
  const corners = [
    [72, 72],
    [W - 72, 72],
    [72, H - 72],
    [W - 72, H - 72],
  ];
  ctx.fillStyle = '#e5b85c';
  ctx.font = '24px "Cinzel", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  corners.forEach(([cx, cy]) => ctx.fillText('✦', cx, cy));

  // 3. Encabezado superior
  let y = isStory ? 115 : 96;
  ctx.fillStyle = '#e5b85c';
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('✦ ORÁCULO DEL PENTÁGONO · CARTA ASTRAL BÉLICA ✦', W / 2, y);

  y += isStory ? 54 : 44;
  const headerSubtitle = options.userName?.trim()
    ? `CARTA NATAL DE ${options.userName.trim().toUpperCase()}`
    : '¿A QUÉ PAÍS ATACABA EE. UU. CUANDO NACISTE?';
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(headerSubtitle, W / 2, y);

  // Pastilla de Fecha y Hora de nacimiento
  y += isStory ? 52 : 42;
  const birthBadge = `${result.input.formattedBirthDate.toUpperCase()}  ·  ${result.input.birthTime} HS`;
  ctx.font = '500 22px "JetBrains Mono", monospace';
  const badgeW = Math.min(W - 180, ctx.measureText(birthBadge).width + 64);
  ctx.fillStyle = 'rgba(229, 184, 92, 0.12)';
  drawRoundedRect(ctx, (W - badgeW) / 2, y - 24, badgeW, 46, 23);
  ctx.fill();
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.4)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#f8dfa1';
  ctx.fillText(birthBadge, W / 2, y + 1);

  // 4. Símbolo central + País atacado
  const { primaryConflict, simultaneousCountries, sittingPresident, tacticalHouse } = result;

  y = isStory ? 395 : 295;
  ctx.font = isStory ? '96px sans-serif' : '76px sans-serif';
  ctx.fillText(primaryConflict.flag || '🎯', W / 2, y);

  y += isStory ? 85 : 68;
  ctx.fillStyle = '#f87171';
  ctx.font = '600 21px "JetBrains Mono", monospace';
  ctx.fillText('SIGNO SOLAR BÉLICO · OBJETIVO PRINCIPAL', W / 2, y);

  y += isStory ? 66 : 56;
  ctx.fillStyle = '#fff8e7';
  ctx.font = isStory ? '800 62px "Cinzel", serif' : '800 52px "Cinzel", serif';
  const countryLines = wrapCanvasText(ctx, primaryConflict.country.toUpperCase(), W - 160, 2);
  countryLines.forEach((line) => {
    ctx.fillText(line, W / 2, y);
    y += isStory ? 70 : 58;
  });

  // Nombre de la operación
  y += 4;
  ctx.fillStyle = '#e5b85c';
  ctx.font = isStory ? '600 28px "Cormorant Garamond", serif' : '600 25px "Cormorant Garamond", serif';
  const opLines = wrapCanvasText(ctx, primaryConflict.operation, W - 170, 2);
  opLines.forEach((line) => {
    ctx.fillText(line, W / 2, y);
    y += isStory ? 36 : 31;
  });

  // Si había múltiples países atacados en simultáneo
  if (simultaneousCountries.length > 1) {
    y += 12;
    const extraText = `⚡ ${simultaneousCountries.length} FRENTES ACTIVOS AL MISMO TIEMPO: ${simultaneousCountries
      .slice(0, 4)
      .join(' · ')
      .toUpperCase()}`;
    ctx.font = '600 19px "JetBrains Mono", monospace';
    const pillW = Math.min(W - 140, ctx.measureText(extraText).width + 44);
    ctx.fillStyle = 'rgba(239, 68, 68, 0.16)';
    drawRoundedRect(ctx, (W - pillW) / 2, y - 20, pillW, 38, 19);
    ctx.fill();
    ctx.strokeStyle = 'rgba(248, 113, 113, 0.45)';
    ctx.stroke();
    ctx.fillStyle = '#fecaca';
    ctx.fillText(extraText, W / 2, y + 1);
    y += 38;
  } else {
    y += 14;
  }

  // 5. Tres cartas / pilares astrológicos (Arquetipo, Ascendente por Hora, Presidente)
  const gridY = y + (isStory ? 22 : 12);
  const gridH = isStory ? 175 : 142;
  const cardGap = 18;
  const totalGridW = W - 156;
  const colW = (totalGridW - cardGap * 2) / 3;
  const startX = 78;

  const pillars = [
    {
      label: 'ARQUETIPO NATAL',
      value: primaryConflict.archetype,
      sub: primaryConflict.constellation,
    },
    {
      label: `ASCENDENTE (${result.input.birthTime})`,
      value: tacticalHouse.ascendant.split('(')[0].trim(),
      sub: `${tacticalHouse.house} · Hora Pentágono`,
    },
    {
      label: 'REGENTE CASA BLANCA',
      value: sittingPresident.name,
      sub: `Día #${result.daysElapsed.toLocaleString('es-ES')} de operación`,
    },
  ];

  pillars.forEach((p, idx) => {
    const cx = startX + idx * (colW + cardGap);
    ctx.fillStyle = 'rgba(17, 21, 40, 0.86)';
    drawRoundedRect(ctx, cx, gridY, colW, gridH, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(229, 184, 92, 0.32)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = '#e5b85c';
    ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillText(p.label, cx + colW / 2, gridY + 30);

    ctx.fillStyle = '#ffffff';
    ctx.font = isStory ? '700 22px "Plus Jakarta Sans", sans-serif' : '700 20px "Plus Jakarta Sans", sans-serif';
    const valLines = wrapCanvasText(ctx, p.value, colW - 26, 2);
    let vy = gridY + (isStory ? 68 : 60);
    valLines.forEach((l) => {
      ctx.fillText(l, cx + colW / 2, vy);
      vy += 27;
    });

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
    const subLines = wrapCanvasText(ctx, p.sub, colW - 24, 1);
    ctx.fillText(subLines[0] || '', cx + colW / 2, gridY + gridH - 22);
  });

  y = gridY + gridH + (isStory ? 34 : 20);

  // 6. Bloque de Lectura Satírica ("Tu Horóscopo Imperial")
  const satireBoxH = isStory ? 235 : 165;
  ctx.fillStyle = 'rgba(229, 184, 92, 0.08)';
  drawRoundedRect(ctx, 78, y, W - 156, satireBoxH, 20);
  ctx.fill();
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.35)';
  ctx.stroke();

  ctx.fillStyle = '#f8dfa1';
  ctx.font = '600 19px "JetBrains Mono", monospace';
  ctx.fillText('🔮 LECTURA ASTRAL DE TU PRIMER RESPIRO', W / 2, y + 34);

  ctx.fillStyle = '#f1f5f9';
  ctx.font = isStory
    ? 'italic 600 29px "Cormorant Garamond", serif'
    : 'italic 600 25px "Cormorant Garamond", serif';
  const satireLines = wrapCanvasText(ctx, `“${primaryConflict.horoscopeSatire}”`, W - 220, isStory ? 4 : 3);
  let sy = y + (isStory ? 80 : 68);
  satireLines.forEach((line) => {
    ctx.fillText(line, W / 2, sy);
    sy += isStory ? 38 : 31;
  });

  y += satireBoxH + (isStory ? 28 : 16);

  // 7. Bloque de Dato Histórico Real Verificado (solo completo en Story o compacto en Post)
  const factBoxH = isStory ? 255 : 155;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
  drawRoundedRect(ctx, 78, y, W - 156, factBoxH, 20);
  ctx.fill();
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
  ctx.stroke();

  ctx.fillStyle = '#93c5fd';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText('📂 EXPEDIENTE HISTÓRICO REAL VERIFICADO', W / 2, y + 32);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = isStory ? '400 23px "Plus Jakarta Sans", sans-serif' : '400 20px "Plus Jakarta Sans", sans-serif';
  const factLines = wrapCanvasText(ctx, primaryConflict.summary, W - 220, isStory ? 4 : 3);
  let fy = y + (isStory ? 72 : 62);
  factLines.forEach((line) => {
    ctx.fillText(line, W / 2, fy);
    fy += isStory ? 34 : 27;
  });

  if (isStory) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 17px "JetBrains Mono", monospace';
    const srcLine = wrapCanvasText(ctx, `Fuente: ${primaryConflict.source}`, W - 220, 1);
    ctx.fillText(srcLine[0] || '', W / 2, y + factBoxH - 22);
  }

  // 8. Footer Call-To-Action con el enlace de la web para atraer más usuarios
  const footerH = isStory ? 132 : 104;
  const footerY = H - 74 - footerH;
  const ctaGrad = ctx.createLinearGradient(78, footerY, W - 78, footerY + footerH);
  ctaGrad.addColorStop(0, 'rgba(229, 184, 92, 0.22)');
  ctaGrad.addColorStop(0.5, 'rgba(229, 184, 92, 0.34)');
  ctaGrad.addColorStop(1, 'rgba(229, 184, 92, 0.22)');
  ctx.fillStyle = ctaGrad;
  drawRoundedRect(ctx, 78, footerY, W - 156, footerH, 20);
  ctx.fill();
  ctx.strokeStyle = '#e5b85c';
  ctx.lineWidth = 2;
  ctx.stroke();

  const displayDomain = getDisplayDomain(options.customDomain);
  ctx.fillStyle = '#fef3c7';
  ctx.font = isStory ? '600 22px "Plus Jakarta Sans", sans-serif' : '600 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('DESCUBRE TU PROPIA CARTA ASTRAL BÉLICA EN:', W / 2, footerY + (isStory ? 44 : 35));

  ctx.fillStyle = '#ffffff';
  ctx.font = isStory ? '700 32px "JetBrains Mono", monospace' : '700 27px "JetBrains Mono", monospace';
  ctx.fillText(`🔗 ${displayDomain}`, W / 2, footerY + (isStory ? 92 : 74));

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));

  return { dataUrl, blob };
}
