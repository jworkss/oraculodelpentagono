import React from 'react';
import { Calendar, Clock, Globe2, Sparkles, User } from 'lucide-react';
import { TIMEZONE_OPTIONS } from '../utils/astrologyEngine';

export default function BirthFormCard({
  userName,
  setUserName,
  birthDate,
  setBirthDate,
  birthTime,
  setBirthTime,
  offsetHours,
  setOffsetHours,
  onSubmit,
}) {
  return (
    <form className="oracle-form-card" onSubmit={onSubmit}>
      <div className="form-card-ornament">✦ CONSULTA TU CARTA NATAL GEOPOLÍTICA ✦</div>

      <div className="form-grid">
        <div className="field-group">
          <label htmlFor="userName">
            <User size={15} />
            <span>Tu nombre o alias (opcional, para tu tarjeta)</span>
          </label>
          <input
            id="userName"
            type="text"
            maxLength={32}
            placeholder="Ej: Sofía, Valentín..."
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
        </div>

        <div className="field-group">
          <label htmlFor="birthDate">
            <Calendar size={15} />
            <span>Fecha de nacimiento *</span>
          </label>
          <input
            id="birthDate"
            type="date"
            required
            min="1898-01-01"
            max="2026-12-31"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
          />
        </div>

        <div className="field-group">
          <label htmlFor="birthTime">
            <Clock size={15} />
            <span>Hora exacta (define tu Ascendente Táctico)</span>
          </label>
          <input
            id="birthTime"
            type="time"
            value={birthTime}
            onChange={(e) => setBirthTime(e.target.value)}
          />
        </div>

        <div className="field-group">
          <label htmlFor="timezone">
            <Globe2 size={15} />
            <span>Zona horaria donde naciste</span>
          </label>
          <select
            id="timezone"
            value={offsetHours}
            onChange={(e) => setOffsetHours(Number(e.target.value))}
          >
            {TIMEZONE_OPTIONS.map((tz) => (
              <option key={tz.label} value={tz.offsetHours}>
                {tz.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="oracle-submit-btn">
        <Sparkles size={18} />
        <span>Revelar qué país atacaba EE. UU. cuando nací</span>
      </button>

      <p className="form-disclaimer">
        El cálculo convierte tu minuto de nacimiento a la hora oficial del Pentágono (Washington D. C.) y cruza archivos históricos reales.
      </p>
    </form>
  );
}
