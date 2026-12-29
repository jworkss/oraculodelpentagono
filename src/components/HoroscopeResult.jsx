import React from 'react';
import { Compass, FileText, Landmark, Layers } from 'lucide-react';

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
    simultaneousCountries,
    sittingPresident,
    tacticalHouse,
  } = result;

  const shortAscendant = tacticalHouse.ascendant.split('(')[0].trim();

  return (
    <article className="horoscope-card" aria-live="polite">
      <div className="card-date-line">
        ✦ {input.formattedBirthDate} · {input.birthTime} hs ✦
      </div>

      <div className="flag-circle" role="img" aria-label={primaryConflict.country}>
        {primaryConflict.flag}
      </div>

      <span className="target-kicker">CUANDO NACISTE, EE. UU. ATACABA O INTERVENÍA EN:</span>
      <h2 className="country-heading">{primaryConflict.country}</h2>
      <p className="operation-subtitle">{primaryConflict.operation}</p>

      {/* Metadatos breves de horóscopo */}
      <div className="mini-pills">
        <span className="mini-pill">
          <Compass size={14} />
          Ascendente ({input.birthTime}): <strong>{shortAscendant}</strong>
        </span>
        <span className="mini-pill">
          <Landmark size={14} />
           Casa Blanca: <strong>{sittingPresident.name}</strong>
        </span>
      </div>

      {simultaneousCountries.length > 1 && (
        <div className="multi-fronts-note">
          <Layers size={15} />
          <span>
            Al mismo tiempo también intervenía en:{' '}
            <strong>
              {simultaneousCountries
                .filter((c) => !primaryConflict.country.includes(c))
                .join(', ') || simultaneousCountries.join(', ')}
            </strong>
          </span>
        </div>
      )}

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
        <span className="source-caption">Fuente: {primaryConflict.source}</span>
      </div>
    </article>
  );
}
