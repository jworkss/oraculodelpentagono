import { CONFLICTS } from '../data/conflicts.js';
import { buildSatiricalReading } from '../data/satireJokes.js';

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

function getDayOfYear(month, day) {
  const daysInMonths = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  return (daysInMonths[month - 1] || 0) + day;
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
 * Afina el Ministro de Guerra/Defensa, Secretario de Estado o Senador clave
 * exactamente para el año de nacimiento en guerras largas que abarcaron varios gabinetes.
 */
function resolvePowerFigureByYear(year, conflict) {
  const startYear = new Date(conflict.start).getUTCFullYear();
  const endYear = new Date(conflict.end).getUTCFullYear();
  const spansMultipleCabinets = endYear - startYear >= 4 || (conflict.keyFigure && conflict.keyFigure.includes('/'));

  if (conflict.keyFigure && !spansMultipleCabinets) {
    return conflict.keyFigure;
  }

  if (year >= 1912 && year <= 1920) return 'Robert Lansing (Sec. de Estado) · Newton D. Baker (Guerra)';
  if (year >= 1921 && year <= 1928) return 'Frank B. Kellogg (Sec. de Estado) · Sen. William Borah';
  if (year >= 1929 && year <= 1933) return 'Henry L. Stimson (Sec. de Estado)';
  if (year >= 1934 && year <= 1940) return 'Cordell Hull (Sec. de Estado) · Sen. Gerald Nye';
  if (year >= 1955 && year <= 1960) return 'John Foster Dulles (Sec. de Estado) · Sen. Lyndon B. Johnson';
  if (year >= 1961 && year <= 1968) return 'Robert McNamara (Sec. de Defensa) · Sen. J. William Fulbright';
  if (year >= 1969 && year <= 1975) return 'Henry Kissinger (Estado) · Melvin Laird (Sec. de Defensa)';
  if (year >= 1981 && year <= 1988) return 'Caspar Weinberger (Sec. de Defensa) · George Shultz';
  if (year >= 1991 && year <= 1992) return 'Dick Cheney (Sec. de Defensa) · James Baker';
  if (year >= 1993 && year <= 1996) return 'William Perry (Sec. de Defensa) · Sen. Bob Dole';
  if (year >= 1997 && year <= 2000) return 'Madeleine Albright (Estado) · William Cohen (Defensa)';
  if (year >= 2001 && year <= 2006) return 'Donald Rumsfeld (Sec. de Defensa) · Dick Cheney';
  if (year >= 2007 && year <= 2010) return 'Robert Gates (Sec. de Defensa) · Sen. John McCain';
  if (year >= 2011 && year <= 2013) return 'Hillary Clinton (Estado) · Leon Panetta (Sec. de Defensa)';
  if (year >= 2014 && year <= 2016) return 'Ash Carter (Sec. de Defensa) · John Kerry (Estado)';
  if (year >= 2017 && year <= 2020) return 'Jim Mattis (Sec. de Defensa) · Sen. Lindsey Graham';
  if (year >= 2021 && year <= 2024) return 'Lloyd Austin (Sec. de Defensa) · Antony Blinken';
  if (year >= 2025) return 'Pete Hegseth (Sec. de Defensa) · Marco Rubio (Estado)';

  return conflict.keyFigure || 'Departamento de Defensa · Comité del Senado';
}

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
  const userQuadrant = Math.floor(hour / 6);

  // División por franjas de meses al inicio más cercano + plus silencioso según la hora ingresada
  const scoredCandidates = candidates.map((c) => {
    const startDate = new Date(c.start);
    const opStartYear = startDate.getUTCFullYear();
    const opStartMonth = startDate.getUTCMonth() + 1;
    const opStartDay = startDate.getUTCDate();
    const opStartHour = startDate.getUTCHours();
    const opStartMin = startDate.getUTCMinutes();

    const opDOY = getDayOfYear(opStartMonth, opStartDay);
    const startedThisYear = opStartYear === year;

    const rawDiffDays = Math.abs(birthDOY - opDOY);
    const monthBandDist = startedThisYear ? rawDiffDays : Math.min(rawDiffDays, 365 - rawDiffDays);
    const monthScore = Math.max(0, 100 - (monthBandDist / 182.5) * 100);

    const startMs = Date.parse(c.start);
    const endMs = Date.parse(c.end);
    const isStrictlyInside = birthUtcMs >= startMs && birthUtcMs <= endMs;
    const acuteSameYearBonus = startedThisYear && isStrictlyInside ? 14 : isStrictlyInside ? 4 : 0;

    const opMinutes = opStartHour * 60 + opStartMin;
    const circularMinDiff = Math.min(Math.abs(userMinutes - opMinutes), 1440 - Math.abs(userMinutes - opMinutes));
    const proximityBonus = (1 - circularMinDiff / 720) * 20;
    const opQuadrant = Math.floor(opStartHour / 6);
    const quadrantBonus = userQuadrant === opQuadrant ? 8 : 0;
    const timeBonus = proximityBonus + quadrantBonus;

    return {
      conflict: c,
      totalScore: monthScore + acuteSameYearBonus + timeBonus,
      opStartFormatted: formatMonthDayEs(startDate),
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

  // En Vietnam antes de agosto 1964 (Golfo de Tonkín) o después de su derogación en 1971 no regía voto activo del Congreso
  let approvedByCongress = Boolean(primaryConflict.approvedByCongress);
  if (primaryConflict.id === 'guerra-de-vietnam-1955' && year < 1964) {
    approvedByCongress = false;
  }

  // Ascendente: El Congreso (si fue aprobado por el Congreso) o el Presidente en ejercicio (si actuó por su cuenta)
  const politicalAscendant = approvedByCongress
    ? `El Congreso de EE. UU. (junto a ${sittingPresident.name})`
    : `${sittingPresident.name} (sin aprobación del Congreso)`;

  // Franja política: Ministro de Guerra / Defensa / Estado o Senador clave de la época
  const powerFranja = resolvePowerFigureByYear(year, primaryConflict);

  // Muchos más chistes deterministas para Tu Signo Bélico
  const satireReading = buildSatiricalReading({
    year,
    month,
    day,
    hour,
    minute,
    approvedByCongress,
  });

  const degSolar = ((day * 11 + hour * 15 + minute) % 360).toFixed(1);
  const degAsc = ((month * 29 + hour * 14 + minute * 3) % 360).toFixed(1);

  return {
    input: {
      birthDate,
      birthYear: year,
      birthTime: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
      formattedBirthDate: new Intl.DateTimeFormat('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(Date.UTC(year, month - 1, day))),
    },
    primaryConflict,
    otherYearConflicts,
    sittingPresident,
    approvedByCongress,
    politicalAscendant,
    powerFranja,
    satireReading,
    isNearestFallback,
    matchInfo: {
      yearTotalOperations: candidates.length,
      opStartFormatted: winner.opStartFormatted,
    },
    astroCoords: {
      solarDegree: `${degSolar}°`,
      ascendantDegree: `${degAsc}°`,
    },
  };
}
