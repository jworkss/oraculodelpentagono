import { CONFLICTS } from '../data/conflicts.js';

/**
 * Presidentes de EE. UU. con fechas exactas de investidura para determinar
 * quién ocupaba el Despacho Oval en el instante exacto del nacimiento.
 */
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

/**
 * Las 12 Casas Astrales-Tácticas determinadas por la hora exacta de nacimiento.
 */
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

/**
 * Zonas horarias comunes en el mundo hispanohablante y global para ajustar
 * el minuto exacto de nacimiento a UTC y a la hora de Washington D.C.
 */
export const TIMEZONE_OPTIONS = [
  { label: 'Argentina / Chile / Uruguay / Brasil (UTC-3)', offsetHours: -3 },
  { label: 'Bolivia / Venezuela / Caribe / Este EE. UU. (UTC-4)', offsetHours: -4 },
  { label: 'Colombia / Perú / Ecuador / Panamá (UTC-5)', offsetHours: -5 },
  { label: 'México (Centro) / Centroamérica (UTC-6)', offsetHours: -6 },
  { label: 'España (Península) / Europa Central (UTC+1)', offsetHours: 1 },
  { label: 'Islas Canarias / Reino Unido / UTC (UTC+0)', offsetHours: 0 },
  { label: 'Pacífico EE. UU. / Tijuana (UTC-8)', offsetHours: -8 },
];

function getDoctrineByYear(year) {
  if (year < 1913) return 'Doctrina del Gran Garrote ("Big Stick")';
  if (year < 1934) return 'Diplomacia del Dólar y Guerras Bananeras';
  if (year < 1946) return 'Arsenal Global y Hegemonía Atómica';
  if (year < 1961) return 'Doctrina Truman de Contención';
  if (year < 1976) return 'Teoría del Dominó y Contrainsurgencia';
  if (year < 1990) return 'Doctrina Reagan de Guerra por Delegación';
  if (year < 2001) return 'Intervencionismo Unipolar Post-Guerra Fría';
  if (year < 2013) return 'Guerra Global contra el Terror';
  return 'Guerra Híbrida, Drones y Proyección Aeronaval';
}

function formatPentagonTime(utcDate) {
  try {
    return new Intl.DateTimeFormat('es-ES', {
      timeZone: 'America/New_York',
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(utcDate);
  } catch {
    return utcDate.toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
  }
}

/**
 * Calcula la Carta Astral Bélica completa a partir de fecha, hora y huso horario.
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

  // Construimos instante UTC real restando el offset local (local = UTC + offset -> UTC = local - offset)
  const birthUtcMs = Date.UTC(year, month - 1, day, hour, minute, 0) - offsetHours * 3600 * 1000;
  const birthUtcDate = new Date(birthUtcMs);

  // Buscar todos los conflictos activos en ese milisegundo exacto
  const activeConflicts = CONFLICTS.filter((c) => {
    const startMs = Date.parse(c.start);
    const endMs = Date.parse(c.end);
    return birthUtcMs >= startMs && birthUtcMs <= endMs;
  });

  let matchedConflicts = [...activeConflicts];
  let isNearestFallback = false;

  // Si la fecha es anterior a abril de 1898 o posterior al rango, buscamos el conflicto más cercano
  if (matchedConflicts.length === 0) {
    isNearestFallback = true;
    let closest = CONFLICTS[0];
    let minDiff = Infinity;
    for (const c of CONFLICTS) {
      const startMs = Date.parse(c.start);
      const endMs = Date.parse(c.end);
      const diff = Math.min(Math.abs(birthUtcMs - startMs), Math.abs(birthUtcMs - endMs));
      if (diff < minDiff) {
        minDiff = diff;
        closest = c;
      }
    }
    matchedConflicts = [closest];
  }

  // Ordenar: mayor intensidad aguda primero; en empate, la operación que inició más recientemente
  matchedConflicts.sort((a, b) => {
    if (b.intensity !== a.intensity) return b.intensity - a.intensity;
    return Date.parse(b.start) - Date.parse(a.start);
  });

  const primaryConflict = matchedConflicts[0];
  const secondaryConflicts = matchedConflicts.slice(1);

  // Presidente exacto en funciones en ese minuto
  const sittingPresident =
    US_PRESIDENTS.find((p) => {
      const s = Date.parse(p.start);
      const e = Date.parse(p.end);
      return birthUtcMs >= s && birthUtcMs <= e;
    }) || { name: primaryConflict.president.split('/')[0].trim(), party: 'Histórico' };

  // Casa astral-táctica según la hora local de nacimiento (0..23 -> 0..11)
  const houseIndex = Math.min(11, Math.max(0, Math.floor(hour / 2)));
  const tacticalHouse = TACTICAL_HOUSES[houseIndex];

  // Días que llevaba activa la operación principal al momento de nacer
  const primaryStartMs = Date.parse(primaryConflict.start);
  const elapsedMs = Math.max(0, birthUtcMs - primaryStartMs);
  const daysElapsed = Math.floor(elapsedMs / (1000 * 60 * 60 * 24)) + 1;
  const hoursElapsed = Math.floor(elapsedMs / (1000 * 60 * 60));

  // Coordenadas astrales decorativas pero deterministas según fecha y hora
  const degSolar = ((day * 11 + hour * 15 + minute) % 360).toFixed(1);
  const degAsc = ((month * 29 + hour * 14 + minute * 3) % 360).toFixed(1);

  // Lista única de países bajo intervención simultánea
  const allCountriesSet = new Set();
  matchedConflicts.forEach((c) => {
    c.country
      .split(/,| y | e |\//)
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((name) => allCountriesSet.add(name));
  });

  return {
    input: {
      birthDate,
      birthTime: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
      offsetHours,
      formattedBirthDate: new Intl.DateTimeFormat('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(Date.UTC(year, month - 1, day))),
      pentagonTime: formatPentagonTime(birthUtcDate),
    },
    primaryConflict,
    secondaryConflicts,
    allMatchedConflicts: matchedConflicts,
    simultaneousCountries: Array.from(allCountriesSet),
    sittingPresident,
    tacticalHouse,
    doctrine: getDoctrineByYear(year),
    daysElapsed,
    hoursElapsed,
    isNearestFallback,
    astroCoords: {
      solarDegree: `${degSolar}°`,
      ascendantDegree: `${degAsc}°`,
      pentagonAzimuth: `38°52'15"N 77°03'21"W`,
    },
  };
}
