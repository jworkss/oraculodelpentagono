/**
 * Capa modular de eventos y analítica preparada para escalar en el futuro
 * (ej. conectar con Supabase, Firebase, PostgreSQL o Google Analytics).
 *
 * Actualmente guarda estadísticas anónimas locales y expone un hook limpio
 * mediante VITE_TELEMETRY_ENDPOINT sin bloquear la interfaz.
 */

const STORAGE_KEY = 'oraculo_pentagono_stats_v1';

export function getLocalAnalytics() {
  if (typeof window === 'undefined') return { totalConsultations: 0, byCountry: {} };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { totalConsultations: 0, byCountry: {} };
  } catch {
    return { totalConsultations: 0, byCountry: {} };
  }
}

export async function trackHoroscopeEvent(eventType, payload = {}) {
  if (typeof window === 'undefined') return;

  // 1. Persistencia local agregada para mostrar estadísticas curiosas y probar el flujo de datos
  if (eventType === 'consultation' && payload.country) {
    try {
      const current = getLocalAnalytics();
      current.totalConsultations = (current.totalConsultations || 0) + 1;
      current.byCountry = current.byCountry || {};
      current.byCountry[payload.country] = (current.byCountry[payload.country] || 0) + 1;
      current.lastYearQueried = payload.birthYear;
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    } catch {
      // Ignorar si storage está restringido
    }
  }

  // 2. Hook listo para backend futuro (Supabase / API REST propia)
  const endpoint = import.meta.env.VITE_TELEMETRY_ENDPOINT;
  if (endpoint) {
    try {
      await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType,
          timestamp: new Date().toISOString(),
          ...payload,
        }),
      });
    } catch {
      // Fallo silencioso para no afectar UX
    }
  }
}
