import React from 'react';
import { Calendar, Clock, Sparkles } from 'lucide-react';

export default function BirthFormCard({
  birthDate,
  setBirthDate,
  birthTime,
  setBirthTime,
  onSubmit,
}) {
  return (
    <form className="simple-form-card" onSubmit={onSubmit}>
      <div className="simple-inputs-row">
        <div className="field-box">
          <label htmlFor="birthDate">
            <Calendar size={15} />
            <span>Fecha de nacimiento</span>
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

        <div className="field-box">
          <label htmlFor="birthTime">
            <Clock size={15} />
            <span>Hora de nacimiento</span>
          </label>
          <input
            id="birthTime"
            type="time"
            value={birthTime}
            onChange={(e) => setBirthTime(e.target.value)}
          />
        </div>
      </div>

      <button type="submit" className="submit-btn">
        <Sparkles size={18} />
        <span>Descubrir mi horóscopo bélico</span>
      </button>
    </form>
  );
}
