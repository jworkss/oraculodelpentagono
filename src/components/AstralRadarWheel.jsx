import React from 'react';

/**
 * Astrolabio Místico + Radar del Pentágono en SVG animado.
 * Gira suavemente hacia las coordenadas astrales de la fecha/hora ingresada.
 */
export default function AstralRadarWheel({ solarDegree = 45, ascendantDegree = 190, activeFlag = '✦', isCalculated = false }) {
  const numericSolar = parseFloat(solarDegree) || 45;
  const numericAsc = parseFloat(ascendantDegree) || 190;

  const glyphs = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];

  return (
    <div className={`astral-wheel-wrapper ${isCalculated ? 'is-active' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 360 360" className="astral-wheel-svg">
        <defs>
          <radialGradient id="radarCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(229, 184, 92, 0.28)" />
            <stop offset="55%" stopColor="rgba(239, 68, 68, 0.1)" />
            <stop offset="100%" stopColor="rgba(7, 8, 18, 0)" />
          </radialGradient>
          <linearGradient id="sweepGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(229, 184, 92, 0.38)" />
            <stop offset="100%" stopColor="rgba(229, 184, 92, 0)" />
          </linearGradient>
        </defs>

        {/* Resplandor central */}
        <circle cx="180" cy="180" r="165" fill="url(#radarCoreGlow)" />

        {/* Anillo exterior graduado */}
        <circle cx="180" cy="180" r="166" fill="none" stroke="rgba(229, 184, 92, 0.35)" strokeWidth="1.2" />
        <circle
          cx="180"
          cy="180"
          r="154"
          fill="none"
          stroke="rgba(229, 184, 92, 0.18)"
          strokeWidth="1"
          strokeDasharray="3 6"
        />

        {/* Rueda zodiacal giratoria */}
        <g
          className="wheel-ring-slow"
          style={{
            transformOrigin: '180px 180px',
            transform: `rotate(${numericSolar}deg)`,
            transition: 'transform 1.3s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <circle cx="180" cy="180" r="132" fill="none" stroke="rgba(229, 184, 92, 0.28)" strokeWidth="1" />
          {glyphs.map((glyph, idx) => {
            const angle = idx * 30;
            const rad = ((angle - 90) * Math.PI) / 180;
            const x1 = 180 + 132 * Math.cos(rad);
            const y1 = 180 + 132 * Math.sin(rad);
            const x2 = 180 + 166 * Math.cos(rad);
            const y2 = 180 + 166 * Math.sin(rad);

            const textRad = ((angle + 15 - 90) * Math.PI) / 180;
            const tx = 180 + 148 * Math.cos(textRad);
            const ty = 180 + 148 * Math.sin(textRad);

            return (
              <g key={glyph}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(229, 184, 92, 0.22)" strokeWidth="1" />
                <text
                  x={tx}
                  y={ty}
                  fill="rgba(248, 223, 161, 0.72)"
                  fontSize="11"
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {glyph}
                </text>
              </g>
            );
          })}
        </g>

        {/* Pentágono geométrico sagrado / militar en el anillo intermedio */}
        <g
          style={{
            transformOrigin: '180px 180px',
            transform: `rotate(${numericAsc}deg)`,
            transition: 'transform 1.5s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <polygon
            points="180,68 286,145 246,270 114,270 74,145"
            fill="rgba(229, 184, 92, 0.03)"
            stroke="rgba(229, 184, 92, 0.32)"
            strokeWidth="1.2"
          />
          <circle cx="180" cy="68" r="4" fill="#f87171" />
        </g>

        {/* Retícula de radar táctico */}
        <circle cx="180" cy="180" r="92" fill="none" stroke="rgba(248, 113, 113, 0.22)" strokeWidth="1" />
        <circle cx="180" cy="180" r="54" fill="none" stroke="rgba(229, 184, 92, 0.25)" strokeWidth="1" />
        <line x1="25" y1="180" x2="335" y2="180" stroke="rgba(229, 184, 92, 0.14)" strokeWidth="1" />
        <line x1="180" y1="25" x2="180" y2="335" stroke="rgba(229, 184, 92, 0.14)" strokeWidth="1" />

        {/* Haz de barrido del radar */}
        <g className="radar-sweep-arm" style={{ transformOrigin: '180px 180px' }}>
          <path d="M180,180 L180,48 A132,132 0 0,1 275,88 Z" fill="url(#sweepGrad)" opacity="0.45" />
          <line x1="180" y1="180" x2="180" y2="48" stroke="rgba(229, 184, 92, 0.65)" strokeWidth="1.5" />
        </g>

        {/* Punto de impacto activo */}
        {isCalculated && (
          <g className="radar-target-blip">
            <circle cx="222" cy="126" r="5" fill="#ef4444" />
            <circle cx="222" cy="126" r="12" fill="none" stroke="#ef4444" strokeWidth="1.4" opacity="0.65" />
          </g>
        )}
      </svg>

      <div className="astral-wheel-center">
        <span className="astral-wheel-flag">{activeFlag}</span>
      </div>
    </div>
  );
}
