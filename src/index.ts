import {
  NEO_WEATHER_ICONS,
  NEO_WEATHER_ICON_NAMES,
  NEO_WEATHER_MANIFEST,
  NEO_WEATHER_SPRITE_SVG,
  type NeoWeatherIconManifestEntry,
  type NeoWeatherIconName,
} from './generated/icons';

export * from './generated/icons';

export type NeoWeatherPreset =
  | 'sunny'
  | 'mostly-clear'
  | 'partly'
  | 'cloudy'
  | 'overcast'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'showers'
  | 'heavy-rain'
  | 'thunderstorm'
  | 'snow'
  | 'blizzard'
  | 'rainbow'
  | 'dust'
  | 'aurora';

export interface RenderIconOptions {
  /** Square pixel dimension (clamped safely to 8..1024). Default: 48 */
  size?: number;
  /**
   * Optional alphanumeric prefix added to internal SVG gradient/filter IDs
   * when rendering the *same* icon multiple times on one HTML document.
   * Note: Different Neo Weather Icons already have globally unique IDs (`nwi-*`) out of the box.
   */
  idPrefix?: string;
  /** Accessible title; if omitted, SVG is marked `aria-hidden="true" focusable="false"` */
  title?: string;
  /** Optional CSS class name added to the root `<svg>` element */
  className?: string;
}

export interface WmoResolveOptions {
  /** True for daytime solar elevation, false for night. Default: true */
  isDay?: boolean;
  /** Optional phenomenon override ('aurora' | 'dust' | 'rainbow' | 'cloudy') */
  preset?: NeoWeatherPreset;
}

export interface CdnUrlOptions {
  /** Base CDN or self-hosted Edge API origin. Default: jsDelivr GitHub release CDN */
  baseUrl?: string;
  /** Package version tag for immutable caching. Default: '1.0.0' */
  version?: string;
}

const SAFE_PREFIX_RE = /^[a-zA-Z0-9_-]{1,24}$/;

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function isNeoWeatherIconName(value: string): value is NeoWeatherIconName {
  return Object.prototype.hasOwnProperty.call(NEO_WEATHER_ICONS, value);
}

export function sanitizeIdPrefix(prefix: string): string {
  const cleaned = prefix.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24);
  if (!cleaned || !SAFE_PREFIX_RE.test(cleaned)) {
    throw new Error(
      `Invalid idPrefix "${prefix}". Expected 1-24 alphanumeric, hyphen, or underscore characters.`
    );
  }
  return cleaned;
}

/**
 * Scope internal SVG `<defs>` IDs (`id="..."`, `url(#...)`, `href="#..."`) with a caller-supplied instance prefix.
 */
export function scopeIconIds(svg: string, idPrefix: string): string {
  const p = sanitizeIdPrefix(idPrefix);
  const ids = new Set<string>();
  for (const match of svg.matchAll(/\bid="([^"]+)"/g)) {
    ids.add(match[1]);
  }
  if (ids.size === 0) return svg;

  return svg
    .replace(/\bid="([^"]+)"/g, (full, id: string) => (ids.has(id) ? `id="${p}-${id}"` : full))
    .replace(/url\(#([^)]+)\)/g, (full, id: string) =>
      ids.has(id) ? `url(#${p}-${id})` : full
    )
    .replace(/\bhref="#([^"]+)"/g, (full, id: string) =>
      ids.has(id) ? `href="#${p}-${id}"` : full
    );
}

/**
 * Returns a ready-to-render, XSS-safe SVG string for the requested Neo Weather Icon.
 */
export function getWeatherIconSvg(
  name: NeoWeatherIconName,
  options: RenderIconOptions = {}
): string {
  if (!isNeoWeatherIconName(name)) {
    throw new Error(`Unknown Neo Weather Icon "${String(name)}".`);
  }

  let svg = NEO_WEATHER_ICONS[name];

  if (options.idPrefix !== undefined) {
    svg = scopeIconIds(svg, options.idPrefix);
  }

  const size =
    options.size !== undefined
      ? Math.max(8, Math.min(1024, Math.round(Number(options.size) || 48)))
      : 48;

  if (size !== 48) {
    svg = svg
      .replace(/\bwidth="48"/, `width="${size}"`)
      .replace(/\bheight="48"/, `height="${size}"`);
  }

  const extraAttrs: string[] = [];
  if (options.className) {
    extraAttrs.push(`class="${escapeHtmlAttr(options.className)}"`);
  }

  if (options.title) {
    const safeTitle = escapeHtmlAttr(options.title);
    extraAttrs.push(`role="img"`, `aria-label="${safeTitle}"`);
    svg = svg.replace(/<svg([^>]*)>/, `<svg$1 ${extraAttrs.join(' ')}><title>${safeTitle}</title>`);
  } else {
    extraAttrs.push(`aria-hidden="true"`, `focusable="false"`);
    svg = svg.replace(/<svg([^>]*)>/, `<svg$1 ${extraAttrs.join(' ')}>`);
  }

  return svg;
}

/**
 * Maps any standard WMO Weather Interpretation Code (0-99, used by Open-Meteo, NOAA, etc.)
 * or explicit atmospheric preset to its canonical `NeoWeatherIconName`.
 */
export function resolveWmoIconName(
  wmoCode: number,
  options: WmoResolveOptions = {}
): NeoWeatherIconName {
  const isDay = options.isDay ?? true;
  const preset = options.preset;

  if (preset) {
    switch (preset) {
      case 'aurora':
        return 'aurora';
      case 'dust':
        return 'dust';
      case 'rainbow':
        return isDay ? 'rainbow-day' : 'rainbow-night';
      case 'cloudy':
        return isDay ? 'cloudy-day' : 'cloudy-night';
      case 'sunny':
        return isDay ? 'clear-day' : 'clear-night';
      case 'mostly-clear':
        return isDay ? 'mostly-clear-day' : 'mostly-clear-night';
      case 'partly':
        return isDay ? 'partly-cloudy-day' : 'partly-cloudy-night';
      case 'overcast':
        return isDay ? 'overcast-day' : 'overcast-night';
      case 'fog':
        return isDay ? 'fog-day' : 'fog-night';
      case 'drizzle':
        return isDay ? 'drizzle-day' : 'drizzle-night';
      case 'rain':
        return isDay ? 'rain-day' : 'rain-night';
      case 'showers':
        return isDay ? 'rain-showers-day' : 'rain-showers-night';
      case 'heavy-rain':
        return 'heavy-rain';
      case 'thunderstorm':
        return 'thunderstorm';
      case 'snow':
        return isDay ? 'snow-day' : 'snow-night';
      case 'blizzard':
        return 'blizzard';
    }
  }

  const code = Math.round(Number(wmoCode) || 0);
  if (code >= 95) return 'thunderstorm';
  if (code === 75 || code === 86) return 'blizzard';
  if ((code >= 71 && code <= 77) || code === 85) return isDay ? 'snow-day' : 'snow-night';
  if (code >= 80 && code <= 82) return isDay ? 'rain-showers-day' : 'rain-showers-night';
  if (code >= 63 && code <= 67) return 'heavy-rain';
  if (code >= 58 && code <= 62) return isDay ? 'rain-day' : 'rain-night';
  if (code >= 51 && code <= 57) return isDay ? 'drizzle-day' : 'drizzle-night';
  if (code === 45 || code === 48) return isDay ? 'fog-day' : 'fog-night';
  if (code === 3) return isDay ? 'overcast-day' : 'overcast-night';
  if (code === 2) return isDay ? 'partly-cloudy-day' : 'partly-cloudy-night';
  if (code === 1) return isDay ? 'mostly-clear-day' : 'mostly-clear-night';
  return isDay ? 'clear-day' : 'clear-night';
}

/**
 * Resolves a WMO weather code (0-99) directly into an inline SVG string.
 */
export function getWeatherIconByWmo(
  wmoCode: number,
  options: WmoResolveOptions & RenderIconOptions = {}
): string {
  const iconName = resolveWmoIconName(wmoCode, options);
  return getWeatherIconSvg(iconName, options);
}

/**
 * Look up manifest metadata (including `sha384-...` Subresource Integrity hash and `etag`) for an icon.
 */
export function getIconMeta(name: NeoWeatherIconName): NeoWeatherIconManifestEntry {
  const found = NEO_WEATHER_MANIFEST.icons.find((i) => i.name === name);
  if (!found) {
    throw new Error(`Unknown Neo Weather Icon "${String(name)}".`);
  }
  return found as unknown as NeoWeatherIconManifestEntry;
}

/**
 * Returns a version-pinned immutable CDN URL together with its SHA-384 Subresource Integrity hash.
 */
export function getSecureIconAsset(
  name: NeoWeatherIconName,
  options: CdnUrlOptions = {}
): { url: string; integrity: string; etag: string } {
  const meta = getIconMeta(name);
  const version = options.version ?? NEO_WEATHER_MANIFEST.version;
  const base = (
    options.baseUrl ?? `https://cdn.jsdelivr.net/gh/nabhi-shah/neo-weather-icons@v${version}`
  ).replace(/\/+$/, '');
  return {
    url: `${base}/icons/${name}.svg`,
    integrity: meta.integrity,
    etag: meta.etag,
  };
}

export {
  NEO_WEATHER_ICONS,
  NEO_WEATHER_ICON_NAMES,
  NEO_WEATHER_MANIFEST,
  NEO_WEATHER_SPRITE_SVG,
};
