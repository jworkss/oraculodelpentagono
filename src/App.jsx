import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Eye, BarChart3 } from 'lucide-react';
import AstralRadarWheel from './components/AstralRadarWheel';
import BirthFormCard from './components/BirthFormCard';
import HistoricalTimelineTicker from './components/HistoricalTimelineTicker';
import HoroscopeResult from './components/HoroscopeResult';
import ShareStudio from './components/ShareStudio';
import { calculateWarHoroscope } from './utils/astrologyEngine';
import { getLocalAnalytics, trackHoroscopeEvent } from './services/telemetryStore';

export default function App() {
  const [userName, setUserName] = useState('');
  const [birthDate, setBirthDate] = useState('1999-04-15');
  const [birthTime, setBirthTime] = useState('03:30');
  const [offsetHours, setOffsetHours] = useState(-3);
  const [result, setResult] = useState(null);
  const [consultCount, setConsultCount] = useState(0);

  const resultSectionRef = useRef(null);

  // Cargar parámetros si alguien entra desde un enlace compartido en WhatsApp / Facebook / IG
  useEffect(() => {
    const localStats = getLocalAnalytics();
    setConsultCount(localStats.totalConsultations || 0);

    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const paramDate = params.get('d');
    const paramTime = params.get('t') || '12:00';
    const paramTz = params.get('tz');
    const paramName = params.get('n') || '';

    if (paramDate && /^\d{4}-\d{2}-\d{2}$/.test(paramDate)) {
      const tzNum = paramTz !== null && !Number.isNaN(Number(paramTz)) ? Number(paramTz) : -3;
      setBirthDate(paramDate);
      setBirthTime(paramTime);
      setOffsetHours(tzNum);
      if (paramName) setUserName(paramName);

      const computed = calculateWarHoroscope({
        birthDate: paramDate,
        birthTime: paramTime,
        offsetHours: tzNum,
      });
      setResult(computed);
    }
  }, []);

  function runCalculation(dateVal, timeVal, tzVal, shouldScroll = true) {
    const computed = calculateWarHoroscope({
      birthDate: dateVal,
      birthTime: timeVal,
      offsetHours: tzVal,
    });
    setResult(computed);

    if (computed) {
      trackHoroscopeEvent('consultation', {
        birthYear: Number(dateVal.slice(0, 4)),
        country: computed.primaryConflict.country,
        operationId: computed.primaryConflict.id,
        simultaneousCount: computed.simultaneousCountries.length,
      });
      setConsultCount((c) => c + 1);

      // Actualizar query string sin recargar para facilitar compartir URL directa
      if (typeof window !== 'undefined' && window.history?.replaceState) {
        const params = new URLSearchParams();
        params.set('d', dateVal);
        params.set('t', timeVal);
        params.set('tz', String(tzVal));
        if (userName.trim()) params.set('n', userName.trim());
        window.history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
      }

      if (shouldScroll) {
        setTimeout(() => {
          resultSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    runCalculation(birthDate, birthTime, offsetHours, true);
  }

  function handlePresetSelect(presetDate, presetTime) {
    setBirthDate(presetDate);
    setBirthTime(presetTime);
    runCalculation(presetDate, presetTime, offsetHours, true);
  }

  function handleJumpToShare() {
    const el = document.getElementById('compartir-carta');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="cosmic-page">
      {/* Fondo estelar decorativo */}
      <div className="starfield-bg" aria-hidden="true" />
      <div className="nebula-glow glow-one" aria-hidden="true" />
      <div className="nebula-glow glow-two" aria-hidden="true" />

      {/* Barra superior */}
      <header className="top-nav">
        <div className="brand-badge">
          <Eye size={18} className="icon-gold" />
          <span>ORÁCULO DEL PENTÁGONO</span>
        </div>
        <div className="nav-meta">
          {consultCount > 0 && (
            <span className="session-counter" title="Consultas registradas en este navegador">
              <BarChart3 size={14} /> {consultCount} {consultCount === 1 ? 'carta leída' : 'cartas leídas'}
            </span>
          )}
          <span className="archive-tag">ARCHIVO 1898–2026</span>
        </div>
      </header>

      <main className="main-content">
        {/* Hero Místico-Satírico */}
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow-pill">
              <Sparkles size={14} />
              <span>ASTROLOGÍA GEOPOLÍTICA · DATOS HISTÓRICOS VERIFICADOS</span>
            </div>

            <h1>
              ¿A qué país estaba atacando <span>Estados Unidos</span> cuando naciste?
            </h1>

            <p className="hero-subtitle">
              Olvida si eres Escorpio con ascendente en Libra. Ingresa tu <strong>fecha y hora exacta de nacimiento</strong> y
              descubre qué operación militar, bombardeo o invasión real regía el cielo del Pentágono en tu primer respiro.
            </p>
          </div>

          <div className="hero-interactive-grid">
            <AstralRadarWheel
              solarDegree={result?.astroCoords?.solarDegree || 42}
              ascendantDegree={result?.astroCoords?.ascendantDegree || 195}
              activeFlag={result?.primaryConflict?.flag || '🦅'}
              isCalculated={Boolean(result)}
            />

            <BirthFormCard
              userName={userName}
              setUserName={setUserName}
              birthDate={birthDate}
              setBirthDate={setBirthDate}
              birthTime={birthTime}
              setBirthTime={setBirthTime}
              offsetHours={offsetHours}
              setOffsetHours={setOffsetHours}
              onSubmit={handleFormSubmit}
            />
          </div>

          <HistoricalTimelineTicker onSelectPreset={handlePresetSelect} />
        </section>

        {/* Resultado de la Carta Astral Bélica + Expediente Real + Estudio de Redes */}
        <div ref={resultSectionRef}>
          {result && (
            <>
              <HoroscopeResult result={result} userName={userName} onJumpToShare={handleJumpToShare} />
              <ShareStudio result={result} userName={userName} />
            </>
          )}
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p className="footer-title">✦ Oráculo del Pentágono — Sátira Astral &amp; Memoria Histórica ✦</p>
          <p className="footer-note">
            Toda la información histórica proviene de registros públicos verificables: <em>Congressional Research Service (Instances of Use of United States Armed Forces Abroad)</em>,{' '}
            <em>Watson Institute &ldquo;Costs of War&rdquo; (Brown University)</em>, <em>National Security Archive</em> y{' '}
            <em>Airwars</em>. El formato astrológico es una sátira educativa y periodística.
          </p>
        </div>
      </footer>
    </div>
  );
}
