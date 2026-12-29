/**
 * Configuración central del sitio (preparada para escalar con analíticas/backend en el futuro).
 * Cuando subas el proyecto a GitHub Pages o dominio propio, detectará tu URL automáticamente,
 * o puedes fijar VITE_SITE_URL en un archivo .env.
 */
export const SITE_CONFIG = {
  appName: 'Oráculo del Pentágono',
  tagline: '¿A qué país estaba atacando EE. UU. cuando naciste?',
  fallbackDomain: 'jworkss.github.io/oraculodelpentagono',
  githubReady: true,
};

export function getPublicSiteUrl(includeParams = null) {
  const envUrl = import.meta.env.VITE_SITE_URL;
  let baseUrl = envUrl;

  if (!baseUrl && typeof window !== 'undefined') {
    const { hostname, origin, pathname } = window.location;
    if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
      baseUrl = `${origin}${pathname}`.replace(/\/index\.html$/, '').replace(/\/$/, '');
    }
  }

  if (!baseUrl) {
    baseUrl = `https://${SITE_CONFIG.fallbackDomain}`;
  }

  if (includeParams && includeParams.birthDate) {
    const params = new URLSearchParams();
    params.set('d', includeParams.birthDate);
    if (includeParams.birthTime) params.set('t', includeParams.birthTime);
    if (includeParams.offsetHours !== undefined) params.set('tz', String(includeParams.offsetHours));
    if (includeParams.userName) params.set('n', includeParams.userName);
    return `${baseUrl}/?${params.toString()}`;
  }

  return baseUrl;
}

export function getDisplayDomain(customDomain = '') {
  if (customDomain && customDomain.trim()) {
    return customDomain.trim().replace(/^https?:\/\//, '').replace(/\/$/, '');
  }
  const url = getPublicSiteUrl();
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}
