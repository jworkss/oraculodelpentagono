import React, { useState } from 'react';
import {
  Compass,
  Crosshair,
  FileText,
  Flame,
  Landmark,
  Layers,
  Moon,
  Radio,
  Scale,
  Share2,
  Sun,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

function formatRangeDate(isoString) {
  const year = parseInt(isoString.slice(0, 4), 10);
  if (year >= 2026 && isoString.startsWith('2026-12-31')) return 'Presente (activo)';
  try {
    return new Intl.DateTimeFormat('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(isoString));
  } catch {
    return isoString.slice(0, 10);
  }
}

export default function HoroscopeResult({ result, userName, onJumpToShare }) {
  const [expandedSecondary, setExpandedSecondary] = useState(null);

  if (!result) return null;

  const {
    input,
    primaryConflict,
    secondaryConflicts,
    simultaneousCountries,
    sittingPresident,
    tacticalHouse,
    doctrine,
    daysElapsed,
    isNearestFallback,
    astroCoords,
  } = result;

  return (
    <section className="result-container" aria-live="polite">
      {/* Cinta superior de telemetría del Pentágono */}
      <div className="telemetry-bar">
        <div className="telemetry-item">
          <Radio size={14} className="pulse-dot" />
          <span>
            HORA PENTÁGONO AL NACER: <strong>{input.pentagonTime} EST/EDT</strong>
          </span>
        </div>
        <div className="telemetry-item">
          <Compass size={14} />
          <span>
            SOL BÉLICO: <strong>{astroCoords.solarDegree}</strong> · ASC: <strong>{astroCoords.ascendantDegree}</strong>
          </span>
        </div>
        <div className="telemetry-item">
          <Crosshair size={14} />
          <span>{astroCoords.pentagonAzimuth}</span>
        </div>
      </div>

      {/* Carta Mayor de Tarot / Signo Principal */}
      <article className="tarot-hero-card">
        <div className="tarot-corner top-left">✦</div>
        <div className="tarot-corner top-right">✦</div>
        <div className="tarot-corner bottom-left">✦</div>
        <div className="tarot-corner bottom-right">✦</div>

        <div className="tarot-eyebrow">
          {userName?.trim()
            ? `CARTA NATAL BÉLICA DE ${userName.trim().toUpperCase()}`
            : 'TU SIGNO SOLAR EN EL COMPLEJO MILITAR-INDUSTRIAL'}
        </div>

        <p className="tarot-birth-meta">
          Nacido/a el <strong>{input.formattedBirthDate}</strong> a las <strong>{input.birthTime} hs</strong>
          {isNearestFallback && ' · (Operación registrada más cercana a tu fecha)'}
        </p>

        <div className="tarot-emblem-row">
          <span className="tarot-flag" role="img" aria-label={primaryConflict.country}>
            {primaryConflict.flag}
          </span>
        </div>

        <div className="tarot-target-label">EN ESE INSTANTE EE. UU. INTERVENÍA MILITARMENTE EN:</div>
        <h2 className="tarot-country-title">{primaryConflict.country}</h2>
        <div className="tarot-operation-name">{primaryConflict.operation}</div>

        {simultaneousCountries.length > 1 && (
          <div className="simultaneous-alert-pill">
            <Layers size={16} />
            <span>
              Conjunción múltiple: EE. UU. tenía operaciones activas en{' '}
              <strong>{simultaneousCountries.length} territorios simultáneamente</strong> ({simultaneousCountries.join(', ')})
            </span>
          </div>
        )}

        {/* Chips de Arquetipo / Constelación / Elemento */}
        <div className="tarot-badges-row">
          <span className="mystic-badge">
            <Sun size={14} /> Arquetipo: <strong>{primaryConflict.archetype}</strong>
          </span>
          <span className="mystic-badge">
            <Flame size={14} /> Elemento: <strong>{primaryConflict.element}</strong>
          </span>
          <span className="mystic-badge">
            <Compass size={14} /> Constelación: <strong>{primaryConflict.constellation}</strong>
          </span>
        </div>

        {/* Cita satírica principal estilo horóscopo */}
        <blockquote className="satire-quote-box">
          <span className="quote-sparkle">🔮 Predicción de tu Signo Bélico</span>
          <p>“{primaryConflict.horoscopeSatire}”</p>
        </blockquote>

        <div className="hero-actions-row">
          <button type="button" className="jump-share-btn" onClick={onJumpToShare}>
            <Share2 size={18} />
            <span>Descargar tarjeta o compartir en Instagram, WhatsApp y Facebook</span>
          </button>
        </div>
      </article>

      {/* Los 3 Pilares Astrológicos (Hora / Presidente / Doctrina) */}
      <div className="astro-pillars-grid">
        <div className="pillar-card">
          <div className="pillar-header">
            <Compass size={18} className="icon-gold" />
            <span>ASCENDENTE POR TU HORA ({input.birthTime})</span>
          </div>
          <h3>{tacticalHouse.ascendant}</h3>
          <div className="pillar-tag">
            {tacticalHouse.house} · Franja {tacticalHouse.range}
          </div>
          <p>{tacticalHouse.prediction}</p>
        </div>

        <div className="pillar-card">
          <div className="pillar-header">
            <Landmark size={18} className="icon-red" />
            <span>PLANETA REGENTE EN CASA BLANCA</span>
          </div>
          <h3>{sittingPresident.name}</h3>
          <div className="pillar-tag">Partido {sittingPresident.party} · Despacho Oval</div>
          <p>
            Cuando diste tu primer respiro, esta operación llevaba{' '}
            <strong>{daysElapsed.toLocaleString('es-ES')} días</strong> activa bajo autorización de Washington.
          </p>
        </div>

        <div className="pillar-card">
          <div className="pillar-header">
            <Moon size={18} className="icon-blue" />
            <span>LUNA EN DOCTRINA IMPERIAL</span>
          </div>
          <h3>{doctrine}</h3>
          <div className="pillar-tag">Región: {primaryConflict.region}</div>
          <p>
            Modalidad táctica dominante en tu cielo natal: <strong>{primaryConflict.actionType}</strong>.
          </p>
        </div>
      </div>

      {/* Expediente Histórico Real Desclasificado */}
      <article className="dossier-card">
        <div className="dossier-stamp">DESCLASIFICADO · DATOS HISTÓRICOS REALES</div>
        <div className="dossier-header">
          <FileText size={22} className="icon-gold" />
          <div>
            <h3>Expediente Histórico: {primaryConflict.operation}</h3>
            <p className="dossier-dates">
              Período documentado: <strong>{formatRangeDate(primaryConflict.start)}</strong> —{' '}
              <strong>{formatRangeDate(primaryConflict.end)}</strong> · Administraciones: {primaryConflict.president}
            </p>
          </div>
        </div>

        <div className="dossier-body-grid">
          <div className="dossier-block">
            <h4>¿Qué estaba ocurriendo realmente?</h4>
            <p>{primaryConflict.summary}</p>
          </div>

          <div className="dossier-block impact-block">
            <h4>Consecuencias e impacto humano/geopolítico</h4>
            <p>{primaryConflict.impact}</p>
          </div>
        </div>

        <div className="dossier-footer">
          <Scale size={15} />
          <span>
            <strong>Fuentes históricas verificables:</strong> {primaryConflict.source}
          </span>
        </div>
      </article>

      {/* Otros conflictos simultáneos activos en esa misma fecha y hora */}
      {secondaryConflicts.length > 0 && (
        <div className="simultaneous-section">
          <div className="simultaneous-header">
            <h3>
              ⚡ Conjunciones Bélicas Simultáneas ({secondaryConflicts.length}{' '}
              {secondaryConflicts.length === 1 ? 'frente adicional activo' : 'frentes adicionales activos'})
            </h3>
            <p>
              Porque un solo frente rara vez basta: al mismo tiempo que nacías, fuerzas o agencias de EE. UU. también ejecutaban estas operaciones reales:
            </p>
          </div>

          <div className="secondary-list">
            {secondaryConflicts.map((conf) => {
              const isOpen = expandedSecondary === conf.id;
              return (
                <div key={conf.id} className={`secondary-card ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="secondary-toggle"
                    onClick={() => setExpandedSecondary(isOpen ? null : conf.id)}
                  >
                    <div className="secondary-title-group">
                      <span className="secondary-flag">{conf.flag}</span>
                      <div>
                        <h4>
                          {conf.country} — <span>{conf.operation}</span>
                        </h4>
                        <small>
                          {conf.actionType} ({formatRangeDate(conf.start)} – {formatRangeDate(conf.end)})
                        </small>
                      </div>
                    </div>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>

                  {isOpen && (
                    <div className="secondary-details">
                      <p>{conf.summary}</p>
                      <p className="secondary-impact">
                        <strong>Impacto:</strong> {conf.impact}
                      </p>
                      <p className="secondary-satire">
                        <em>🔮 Sub-influencia astral: “{conf.horoscopeSatire}”</em>
                      </p>
                      <span className="secondary-source">Fuente: {conf.source}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
