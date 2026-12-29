import React from 'react';
import { ShieldAlert, Sparkles, BookOpen } from 'lucide-react';

const ICONIC_DATES = [
  { label: '20 jul 1969 · Alunizaje', date: '1969-07-20', time: '20:17' },
  { label: '20 dic 1989 · Causa Justa', date: '1989-12-20', time: '01:00' },
  { label: '24 mar 1999 · Balcanes', date: '1999-03-24', time: '20:00' },
  { label: '20 mar 2003 · Shock & Awe', date: '2003-03-20', time: '05:34' },
  { label: '19 mar 2011 · Odyssey Dawn', date: '2011-03-19', time: '17:00' },
  { label: '12 ene 2024 · Mar Rojo', date: '2024-01-12', time: '02:30' },
];

export default function HistoricalTimelineTicker({ onSelectPreset }) {
  return (
    <section className="historical-context-strip" aria-label="Contexto histórico y fechas rápidas">
      <div className="stats-ribbon">
        <div className="stat-pill">
          <ShieldAlert size={16} className="icon-red" />
          <span>
            <strong>+400 intervenciones</strong> documentadas por el Congreso de EE. UU. (CRS)
          </span>
        </div>
        <div className="stat-pill">
          <Sparkles size={16} className="icon-gold" />
          <span>
            <strong>1898 – 2026:</strong> cobertura continua por fecha y minuto exacto
          </span>
        </div>
        <div className="stat-pill">
          <BookOpen size={16} className="icon-blue" />
          <span>
            <strong>Fuentes verificables:</strong> CRS, Brown University &amp; National Security Archive
          </span>
        </div>
      </div>

      <div className="presets-bar">
        <span className="presets-label">¿Curiosidad histórica? Prueba un instante clave:</span>
        <div className="presets-list">
          {ICONIC_DATES.map((item) => (
            <button
              key={item.label}
              type="button"
              className="preset-chip"
              onClick={() => onSelectPreset(item.date, item.time)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
