import React from 'react';
import { Award, FileText, Landmark, Sparkles } from 'lucide-react';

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
    politicalAscendant,
    powerFranja,
    satireReading,
    matchInfo,
  } = result;

  const actionVerb = primaryConflict.verb || 'atacaba / intervenía en';

  return (
    <article className="horoscope-card" aria-live="polite">
      <div className="result-hero-stage">
        <div className="card-date-line">
          ✦ {input.formattedBirthDate} · {input.birthTime} hs ✦
        </div>

        {/* Jerarquía 1: Cuando naciste, Estados Unidos atacaba / intervenía: */}
        <p className="hierarchy-one-lead">
          Cuando naciste, Estados Unidos {actionVerb}:
        </p>

        {/* Jerarquía 2: País */}
        <h2 className="hierarchy-two-country">{primaryConflict.country}</h2>

        {/* Jerarquía 3: Operación (cambio de tamaño sutil respecto al país) */}
        <h3 className="hierarchy-three-operation">{primaryConflict.operation}</h3>
      </div>

      {/* Ascendente (Presidente o Congreso) y Franja (Ministro de Guerra/Defensa o Senador clave) */}
      <div className="political-pills">
        <div className="political-pill">
          <Landmark size={15} />
          <span>
            Ascendente: <strong>{politicalAscendant}</strong>
          </span>
        </div>
        <div className="political-pill">
          <Award size={15} />
          <span>
            Franja: <strong>{powerFranja}</strong>
          </span>
        </div>
      </div>

      {matchInfo.yearTotalOperations > 1 && (
        <div className="astro-band-match">
          <Sparkles size={14} />
          <span>
            En <strong>{input.birthYear}</strong> hubo <strong>{matchInfo.yearTotalOperations} operaciones</strong> activas: asignada por tu franja de meses más cercana al inicio ({matchInfo.opStartFormatted}) + tu hora ({input.birthTime}).
          </span>
        </div>
      )}

      {/* Bloque 1: Sátira Horóscopo con muchos más chistes */}
      <div className="horoscope-satire-section">
        <span className="section-mini-title">
          🔮 Tu signo bélico: {primaryConflict.archetype}
        </span>

        <p className="main-satire-quote">“{primaryConflict.horoscopeSatire}”</p>

        <div className="jokes-grid">
          <div className="joke-item">
            <strong>🏛️ Tu Ascendente Político:</strong>
            <p>{satireReading.ascendantJoke}</p>
          </div>

          <div className="joke-item">
            <strong>💘 Amor y Vínculos:</strong>
            <p>{satireReading.loveJoke}</p>
          </div>

          <div className="joke-item">
            <strong>💸 Dinero y Trabajo:</strong>
            <p>{satireReading.moneyJoke}</p>
          </div>
        </div>

        <div className="astral-extras-bar">
          <span>✨ <strong>Compatibilidad:</strong> {satireReading.compatibility}</span>
          <span>🎯 {satireReading.luckyItem}</span>
        </div>
      </div>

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
            <strong>Otras operaciones de EE. UU. ese año ({input.birthYear}):</strong>{' '}
            {otherYearConflicts.map((c) => `${c.country} (${c.operation})`).join(' · ')}
          </p>
        )}

        <span className="source-caption">Fuente: {primaryConflict.source}</span>
      </div>
    </article>
  );
}
