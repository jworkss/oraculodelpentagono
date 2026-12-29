import { CONFLICTS } from '../data/conflicts.js';

const US_PRESIDENTS = [
  { name: 'William McKinley', party: 'Republicano', start: '1897-03-04T17:00:00Z', end: '1901-09-14T06:15:00Z' },
  { name: 'Theodore Roosevelt', party: 'Republicano', start: '1901-09-14T06:15:01Z', end: '1909-03-04T17:00:00Z' },
  { name: 'William Howard Taft', party: 'Republicano', start: '1909-03-04T17:00:01Z', end: '1913-03-04T17:00:00Z' },
  { name: 'Woodrow Wilson', party: 'Demócrata', start: '1913-03-04T17:00:01Z', end: '1921-03-04T17:00:00Z' },
  { name: 'Warren G. Harding', party: 'Republicano', start: '1921-03-04T17:00:01Z', end: '1923-08-03T02:30:00Z' },
  { name: 'Calvin Coolidge', party: 'Republicano', start: '1923-08-03T02:30:01Z', end: '1929-03-04T17:00:00Z' },
  { name: 'Herbert Hoover', party: 'Republicano', start: '1929-03-04T17:00:01Z', end: '1933-03-04T17:00:00Z' },
  { name: 'Franklin D. Roosevelt', party: 'Demócrata', start: '1933-03-04T17:00:01Z', end: '1945-04-12T20:35:00Z' },
  { name: 'Harry S. Truman', party: 'Demócrata', start: '1945-04-12T20:35:01Z', end: '1953-01-20T17:00:00Z' },
  { name: 'Dwight D. Eisenhower', party: 'Republicano', start: '1953-01-20T17:00:01Z', end: '1961-01-20T17:00:00Z' },
  { name: 'John F. Kennedy', party: 'Demócrata', start: '1961-01-20T17:00:01Z', end: '1963-11-22T18:30:00Z' },
  { name: 'Lyndon B. Johnson', party: 'Demócrata', start: '1963-11-22T18:30:01Z', end: '1969-01-20T17:00:00Z' },
  { name: 'Richard Nixon', party: 'Republicano', start: '1969-01-20T17:00:01Z', end: '1974-08-09T16:00:00Z' },
  { name: 'Gerald Ford', party: 'Republicano', start: '1974-08-09T16:00:01Z', end: '1977-01-20T17:00:00Z' },
  { name: 'Jimmy Carter', party: 'Demócrata', start: '1977-01-20T17:00:01Z', end: '1981-01-20T17:00:00Z' },
  { name: 'Ronald Reagan', party: 'Republicano', start: '1981-01-20T17:00:01Z', end: '1989-01-20T17:00:00Z' },
  { name: 'George H. W. Bush', party: 'Republicano', start: '1989-01-20T17:00:01Z', end: '1993-01-20T17:00:00Z' },
  { name: 'Bill Clinton', party: 'Demócrata', start: '1993-01-20T17:00:01Z', end: '2001-01-20T17:00:00Z' },
  { name: 'George W. Bush', party: 'Republicano', start: '2001-01-20T17:00:01Z', end: '2009-01-20T17:00:00Z' },
  { name: 'Barack Obama', party: 'Demócrata', start: '2009-01-20T17:00:01Z', end: '2017-01-20T17:00:00Z' },
  { name: 'Donald Trump', party: 'Republicano', start: '2017-01-20T17:00:01Z', end: '2021-01-20T17:00:00Z' },
  { name: 'Joe Biden', party: 'Demócrata', start: '2021-01-20T17:00:01Z', end: '2025-01-20T17:00:00Z' },
  { name: 'Donald Trump', party: 'Republicano', start: '2025-01-20T17:00:01Z', end: '2029-01-20T17:00:00Z' },
];

const TACTICAL_HOUSES = [
  {
    house: 'Casa I',
    range: '00:00 – 01:59',
    ascendant: 'Sigilo Nocturno (F-117 Nighthawk)',
    prediction:
      'Naciste en la hora predilecta del Pentágono para cruzar fronteras sin aparecer en el radar. Tomas decisiones importantes de madrugada y avisas al día siguiente.',
  },
  {
    house: 'Casa II',
    range: '02:00 – 03:59',
    ascendant: 'Hora H de Madrugada (Misil Tomahawk)',
    prediction:
      'Tu ascendente vibra con teléfonos rojos sonando a las tres de la mañana. Tienes energía repentina cuando el resto del planeta intenta dormir.',
  },
  {
    house: 'Casa III',
    range: '04:00 – 05:59',
    ascendant: 'Desembarco al Alba (Flota Anfibia)',
    prediction:
      'Primeras luces en la playa y café negro en el centro de mando. Cuando los demás recién se despiertan, tú ya instalaste tres bases operativas.',
  },
  {
    house: 'Casa IV',
    range: '06:00 – 07:59',
    ascendant: 'Briefing Clasificado (Carpeta Top Secret)',
    prediction:
      'Llegaste al mundo a la hora en que la CIA entrega el resumen matutino en la Casa Blanca. Analizas demasiado cada mensaje antes de desayunar.',
  },
  {
    house: 'Casa V',
    range: '08:00 – 09:59',
    ascendant: 'Campana de Wall Street (Complejo Industrial)',
    prediction:
      'Tu nacimiento coincidió con la apertura bursátil de contratistas de defensa. Ves oportunidades estratégicas donde otros solo ven caos.',
  },
  {
    house: 'Casa VI',
    range: '10:00 – 11:59',
    ascendant: 'Comité del Senado (Presupuesto Extraordinario)',
    prediction:
      'Energía de aprobación bipartidista exprés: cuando te propones un gasto grande, nadie en tu entorno logra vetarte el presupuesto.',
  },
  {
    house: 'Casa VII',
    range: '12:00 – 13:59',
    ascendant: 'Rueda de Prensa ("Precisión Quirúrgica")',
    prediction:
      'Dominas el arte de señalar mapas con puntero láser y explicar cualquier desastre personal usando eufemismos diplomáticos impecables.',
  },
  {
    house: 'Casa VIII',
    range: '14:00 – 15:59',
    ascendant: 'Veto en la ONU (Mano Levantada)',
    prediction:
      'Crees profundamente en la democracia de tu grupo de amigos, hasta que votan algo que no te gusta y ejerces tu derecho a veto permanente.',
  },
  {
    house: 'Casa IX',
    range: '16:00 – 17:59',
    ascendant: 'Orden Ejecutiva Vespertina',
    prediction:
      'No pides permiso al Congreso: firmas tus propias resoluciones un viernes a las cinco de la tarde para que nadie alcance a reclamar.',
  },
  {
    house: 'Casa X',
    range: '18:00 – 19:59',
    ascendant: 'Prime Time Infrarrojo (Cadena Nacional)',
    prediction:
      'Naciste en horario estelar de noticiero: tus dramas tienen producción cinematográfica y cobertura en directo las 24 horas.',
  },
  {
    house: 'Casa XI',
    range: '20:00 – 21:59',
    ascendant: 'Sala de Situación (Satélite Geoestacionario)',
    prediction:
      'Monitoreas tres conversaciones al mismo tiempo desde las sombras con memoria fotográfica digna de archivos que se desclasificarán en 50 años.',
  },
  {
    house: 'Casa XII',
    range: '22:00 – 23:59',
    ascendant: 'Vuelo Transoceánico (Bombardero B-2 Spirit)',
    prediction:
      'Recorres distancias emocionales larguísimas sin hacer escalas, apareces cuando nadie te espera y regresas a tu base en completo silencio.',
  },
];

function getDayOfYear(month, day) {
  const daysInMonths = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  return (daysInMonths[month - 1] || 0) + day;
}

function getTimeBandName(hour) {
  if (hour < 6) return 'Madrugada (00:00–05:59)';
  if (hour < 12) return 'Mañana (06:00–11:59)';
  if (hour < 18) return 'Tarde (12:00–17:59)';
  return 'Noche (18:00–23:59)';
}

function formatMonthDayEs(dateObj) {
  try {
    return new Intl.DateTimeFormat('es-ES', {
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    }).format(dateObj);
  } catch {
    return '';
  }
}

/**
 * Calcula la Carta Astral Bélica.
 * Si en el año de nacimiento hubo varias operaciones activas, divide las franjas
 * de meses hacia el inicio de operación más cercano y suma un plus por la franja
 * horaria ingresada por el usuario.
 */
export function calculateWarHoroscope({ birthDate, birthTime = '12:00', offsetHours = -3 }) {
  if (!birthDate) return null;

  const [yearStr, monthStr, dayStr] = birthDate.split('-');
  const [hourStr, minStr] = (birthTime || '12:00').split(':');

  const year = parseInt(yearStr, 10);
  const month = parseInt(monthStr, 10);
  const day = parseInt(dayStr, 10);
  const hour = Number.isNaN(parseInt(hourStr, 10)) ? 12 : parseInt(hourStr, 10);
  const minute = Number.isNaN(parseInt(minStr, 10)) ? 0 : parseInt(minStr, 10);

  const birthUtcMs = Date.UTC(year, month - 1, day, hour, minute, 0) - offsetHours * 3600 * 1000;
  const yearStartMs = Date.UTC(year, 0, 1, 0, 0, 0);
  const yearEndMs = Date.UTC(year, 11, 31, 23, 59, 59);

  // Todas las operaciones presentes durante ese año de nacimiento
  const yearConflicts = CONFLICTS.filter((c) => {
    const startMs = Date.parse(c.start);
    const endMs = Date.parse(c.end);
    return startMs <= yearEndMs && endMs >= yearStartMs;
  });

  let candidates = [...yearConflicts];
  let isNearestFallback = false;

  if (candidates.length === 0) {
    isNearestFallback = true;
    let closest = CONFLICTS[0];
    let minDiff = Infinity;
    for (const c of CONFLICTS) {
      const diff = Math.min(Math.abs(birthUtcMs - Date.parse(c.start)), Math.abs(birthUtcMs - Date.parse(c.end)));
      if (diff < minDiff) {
        minDiff = diff;
        closest = c;
      }
    }
    candidates = [closest];
  }

  const birthDOY = getDayOfYear(month, day);
  const userMinutes = hour * 60 + minute;
  const userQuadrant = Math.floor(hour / 6); // 0: madrugada, 1: mañana, 2: tarde, 3: noche

  // Puntuar cada operación del año dividiendo las franjas de meses al inicio más cercano
  // + un plus según la franja horaria ingresada.
  const scoredCandidates = candidates.map((c) => {
    const startDate = new Date(c.start);
    const opStartYear = startDate.getUTCFullYear();
    const opStartMonth = startDate.getUTCMonth() + 1;
    const opStartDay = startDate.getUTCDate();
    const opStartHour = startDate.getUTCHours();
    const opStartMin = startDate.getUTCMinutes();

    const opDOY = getDayOfYear(opStartMonth, opStartDay);
    const startedThisYear = opStartYear === year;

    // 1. Distancia de franja de meses al inicio más cercano (0..182.5 días)
    const rawDiffDays = Math.abs(birthDOY - opDOY);
    const monthBandDist = startedThisYear ? rawDiffDays : Math.min(rawDiffDays, 365 - rawDiffDays);
    const monthScore = Math.max(0, 100 - (monthBandDist / 182.5) * 100);

    // Pequeño anclaje extra si nació exactamente mientras transcurría una operación iniciada ese mismo año
    const startMs = Date.parse(c.start);
    const endMs = Date.parse(c.end);
    const isStrictlyInside = birthUtcMs >= startMs && birthUtcMs <= endMs;
    const acuteSameYearBonus = startedThisYear && isStrictlyInside ? 14 : isStrictlyInside ? 4 : 0;

    // 2. Plus por franja horaria del usuario (hasta +28 puntos)
    const opMinutes = opStartHour * 60 + opStartMin;
    const circularMinDiff = Math.min(Math.abs(userMinutes - opMinutes), 1440 - Math.abs(userMinutes - opMinutes));
    const proximityBonus = (1 - circularMinDiff / 720) * 20; // 0..20 pts por cercanía horaria exacta
    const opQuadrant = Math.floor(opStartHour / 6);
    const quadrantBonus = userQuadrant === opQuadrant ? 8 : 0; // +8 pts extra si coincide la misma franja del día
    const timeBonus = proximityBonus + quadrantBonus;

    return {
      conflict: c,
      totalScore: monthScore + acuteSameYearBonus + timeBonus,
      monthBandDist,
      timeBonus,
      opStartFormatted: formatMonthDayEs(startDate),
      opTimeBand: getTimeBandName(opStartHour),
      sameTimeQuadrant: userQuadrant === opQuadrant,
    };
  });

  scoredCandidates.sort((a, b) => b.totalScore - a.totalScore);

  const winner = scoredCandidates[0];
  const primaryConflict = winner.conflict;
  const otherYearConflicts = scoredCandidates.slice(1).map((s) => s.conflict);

  const sittingPresident =
    US_PRESIDENTS.find((p) => {
      const s = Date.parse(p.start);
      const e = Date.parse(p.end);
      return birthUtcMs >= s && birthUtcMs <= e;
    }) || { name: primaryConflict.president.split('/')[0].trim(), party: 'Histórico' };

  const houseIndex = Math.min(11, Math.max(0, Math.floor(hour / 2)));
  const tacticalHouse = TACTICAL_HOUSES[houseIndex];

  const degSolar = ((day * 11 + hour * 15 + minute) % 360).toFixed(1);
  const degAsc = ((month * 29 + hour * 14 + minute * 3) % 360).toFixed(1);

  const allCountriesSet = new Set();
  candidates.forEach((c) => {
    c.country
      .split(/,| y | e |\//)
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((name) => allCountriesSet.add(name));
  });

  return {
    input: {
      birthDate,
      birthYear: year,
      birthTime: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
      userTimeBand: getTimeBandName(hour),
      formattedBirthDate: new Intl.DateTimeFormat('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(Date.UTC(year, month - 1, day))),
    },
    primaryConflict,
    otherYearConflicts,
    simultaneousCountries: Array.from(allCountriesSet),
    sittingPresident,
    tacticalHouse,
    isNearestFallback,
    matchInfo: {
      yearTotalOperations: candidates.length,
      opStartFormatted: winner.opStartFormatted,
      opTimeBand: winner.opTimeBand,
      timeBonusApplied: Math.round(winner.timeBonus),
      sameTimeQuadrant: winner.sameTimeQuadrant,
    },
    astroCoords: {
      solarDegree: `${degSolar}°`,
      ascendantDegree: `${degAsc}°`,
    },
  };
}
