import React, { useEffect, useRef, useState } from 'react';
import AstralRadarWheel from './components/AstralRadarWheel';
import BirthFormCard from './components/BirthFormCard';
import HoroscopeResult from './components/HoroscopeResult';
import ShareStudio from './components/ShareStudio';
import { calculateWarHoroscope } from './utils/astrologyEngine';
import { trackHoroscopeEvent } from './services/telemetryStore';

export default function App() {
  const [birthDate, setBirthDate] = useState('1999-04-15');
  const [birthTime, setBirthTime] = useState('03:30');
  const [result, setResult] = useState(null);

  const resultRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const paramDate = params.get('d');
    const paramTime = params.get('t') || '12:00';

    if (paramDate && /^\d{4}-\d{2}-\d{2}$/.test(paramDate)) {
      setBirthDate(paramDate);
      setBirthTime(paramTime);
      setResult(calculateWarHoroscope({ birthDate: paramDate, birthTime: paramTime }));
    }
  }, []);

  function handleFormSubmit(e) {
    e.preventDefault();
    const computed = calculateWarHoroscope({ birthDate, birthTime });
    setResult(computed);

    if (computed) {
      trackHoroscopeEvent('consultation', {
        birthYear: Number(birthDate.slice(0, 4)),
        country: computed.primaryConflict.country,
        operationId: computed.primaryConflict.id,
      });

      if (typeof window !== 'undefined' && window.history?.replaceState) {
        const params = new URLSearchParams({ d: birthDate, t: birthTime });
        window.history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
      }

      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }

  return (
    <div className="page-shell">
      <div className="stars-layer" aria-hidden="true" />

      <main className="narrow-container">
        <header className="simple-hero">
          <div className="mini-wheel">
            <AstralRadarWheel
              solarDegree={result?.astroCoords?.solarDegree || 42}
              ascendantDegree={result?.astroCoords?.ascendantDegree || 195}
              activeFlag={result?.primaryConflict?.flag || '🦅'}
              isCalculated={Boolean(result)}
            />
          </div>

          <span className="kicker-tag">✦ ORÁCULO DEL PENTÁGONO ✦</span>
          <h1>
            ¿A qué país atacaba <span>Estados Unidos</span> cuando naciste?
          </h1>
          <p className="subtitle">
            Ingresa tu fecha y hora de nacimiento para revelar tu horóscopo bélico con datos históricos reales.
          </p>
        </header>

        <BirthFormCard
          birthDate={birthDate}
          setBirthDate={setBirthDate}
          birthTime={birthTime}
          setBirthTime={setBirthTime}
          onSubmit={handleFormSubmit}
        />

        <div ref={resultRef}>
          {result && (
            <>
              <HoroscopeResult result={result} />
              <ShareStudio result={result} />
            </>
          )}
        </div>
      </main>

      <footer className="minimal-footer">
        <p>
          Sátira astral con datos históricos reales verificados (<em>Congressional Research Service</em>,{' '}
          <em>Brown University Costs of War</em> y <em>National Security Archive</em>).
        </p>
      </footer>
    </div>
  );
}
