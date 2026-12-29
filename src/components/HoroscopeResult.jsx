import React from 'react';
import { Clock, Compass, FileText, Landmark, Sparkles } from 'lucide-react';

function formatRangeDate(isoString) {
  if (isoString.startsWith('2026-12-31')) return 'Presente';
  try {
    return new Intl.DateTimeFormat('es-ES', {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(isoString));
  } catch {
    return isoString.slice(0, 4);
  }
}

export default function HoroscopeResult({ result }) {
  if (!result) return null;

  const {
    input,
    primaryConflict,
    otherYearConflicts,
    sittingPresident,
    tacticalHouse,
    matchInfo,
  } = result;

  const shortAscendant = tacticalHouse.ascendant.split('(')[0].trim();

  return (
    <article className="horoscope-card" aria-live="polite">
      {/* Encabezado Hero con bandera en segundo plano (marca de agua sutil) */}
      <div className="result-hero-stage">
        <div className="bg-flag-watermark" aria-hidden="true">
          {primaryConflict.flag}
        </div>

        <div className="card-date-line">
          ✦ {input.formattedBirthDate} · {input.birthTime} hs ✦
        </div>

        {/* 1. Protagonista inicial: "Cuando naciste, EE. UU..." */}
        <p className="lead-when-born">Cuando naciste, EE. UU. ejecutaba:</p>

        {/* 2. Aún más grande: Nombre de la Operación */}
        <h2 className="operation-hero-title">{primaryConflict.operation}</h2>

        {/* 3. En segundo plano: Bandera y nombre del país intervenido */}
        <div className="country-second-plane">
          <span className="country-flag-subtle" role="img" aria-label={primaryConflict.country}>
            {primaryConflict.flag}
          </span>
          <span className="country-name-subtle">
            País intervenido: <strong>{primaryConflict.country}</strong>
          </span>
        </div>
      </div>

      {/* Explicación de franja de meses + plus de franja horaria cuando ese año tuvo varias operaciones */}
      {matchInfo.yearTotalOperations > 1 && (
        <div className="astro-band-match">
          <Sparkles size={14} />
          <span>
            En <strong>{input.birthYear}</strong> hubo <strong>{matchInfo.yearTotalOperations} operaciones</strong> de EE. UU.: te corresponde esta por tu{' '}
            <strong>franja de meses más cercana a su inicio ({matchInfo.opStartFormatted})</strong> + plus de tu{' '}
            <strong>franja horaria ({input.birthTime} hs)</strong>.
          </span>
        </div>
      )}

      {/* Metadatos breves de horóscopo */}
      <div className="mini-pills">
        <span className="mini-pill">
          <Compass size={14} />
          Ascendente: <strong>{shortAscendant}</strong>
        </span>
        <span className="mini-pill">
          <Clock size={14} />
          Franja: <strong>{input.userTimeBand.split(' ')[0]}</strong>
        </span>
        <span className="mini-pill">
          <Landmark size={14} />
          Casa Blanca: <strong>{sittingPresident.name}</strong>
        </span>
      </div>

      {/* Bloque 1: Sátira Horóscopo */}
      <blockquote className="horoscope-quote">
        <span className="section-mini-title">🔮 Tu signo bélico ({primaryConflict.archetype})</span>
        <p>“{primaryConflict.horoscopeSatire}”</p>
        <small className="house-line">{tacticalHouse.prediction}</small>
      </blockquote>

      {/* Bloque 2: Información Histórica Real */}
      <div className="real-history-box">
        <div className="history-box-header">
          <FileText size={16} />
          <span>
            Historia real ({formatRangeDate(primaryConflict.start)} – {formatRangeDate(primaryConflict.end)})
          </span>
        </div>
        <p>{primaryConflict.summary}</p>
        <p className="impact-text">
          <strong>Consecuencias:</strong> {primaryConflict.impact}
        </p>

        {otherYearConflicts.length > 0 && (
          <p className="other-ops-line">
            <strong>Otras operaciones activas ese año ({input.birthYear}):</strong>{' '}
            {otherYearConflicts.map((c) => `${c.operation} (${c.country})`).join(' · ')}
          </p>
        )}

        <span className="source-caption">Fuente: {primaryConflict.source}</span>
      </div>
    </article>
  );
}
