import {
  getIconMeta,
  getWeatherIconSvg,
  isNeoWeatherIconName,
  NEO_WEATHER_MANIFEST,
  NEO_WEATHER_SPRITE_SVG,
  resolveWmoIconName,
  type NeoWeatherIconName,
  type NeoWeatherPreset,
} from './index';

export interface NeoWeatherApiConfig {
  /**
   * Allowed CORS origins. Pass `['*']` (default) for public CDN delivery,
   * or an explicit allowlist such as `['https://app.example.com']` for locked app backends.
   */
  allowedOrigins?: string[];
  /**
   * Optional API keys (`Authorization: Bearer <key>` or `X-API-Key: <key>`).
   * When non-empty, unauthenticated requests receive `401 Unauthorized`.
   */
  apiKeys?: string[];
  /**
   * Max requests per client IP per 60-second sliding window. Default: 240.
   */
  rateLimitPerMinute?: number;
  /**
   * Optional path prefix if mounted under a sub-route (e.g. `'/api/weather-icons'`). Default: `''`.
   */
  basePath?: string;
}

interface RateBucket {
  count: number;
  resetAt: number;
}

const VALID_PRESETS = new Set<NeoWeatherPreset>([
  'sunny',
  'mostly-clear',
  'partly',
  'cloudy',
  'overcast',
  'fog',
  'drizzle',
  'rain',
  'showers',
  'heavy-rain',
  'thunderstorm',
  'snow',
  'blizzard',
  'rainbow',
  'dust',
  'aurora',
]);

/**
 * Constant-time string comparison to prevent timing side-channel leaks on API keys.
 */
function timingSafeEqualStr(a: string, b: string): boolean {
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

const BASE_SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Cross-Origin-Resource-Policy': 'cross-origin',
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
};

const SVG_CSP_HEADER = "default-src 'none'; style-src 'unsafe-inline'";

/**
 * Creates a standards-based Web Fetch (`(req: Request) => Promise<Response>`) Edge API handler
 * compatible with Cloudflare Workers, Netlify Edge Functions, Vercel Edge, Deno Deploy, and Bun.serve.
 */
export function createNeoWeatherApiHandler(config: NeoWeatherApiConfig = {}) {
  const allowedOrigins = config.allowedOrigins?.length ? config.allowedOrigins : ['*'];
  const apiKeys = (config.apiKeys ?? []).filter(Boolean);
  const rateLimit = config.rateLimitPerMinute ?? 240;
  const basePath = (config.basePath ?? '').replace(/\/+$/, '');
  const buckets = new Map<string, RateBucket>();

  function resolveCorsHeaders(req: Request): Record<string, string> | null {
    if (allowedOrigins.includes('*')) {
      return {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
        'Access-Control-Allow-Headers': 'Authorization, X-API-Key, If-None-Match, Content-Type',
        'Access-Control-Expose-Headers':
          'ETag, X-Icon-Integrity, X-Icon-Name, X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset',
        'Access-Control-Max-Age': '86400',
      };
    }
    const origin = req.headers.get('origin');
    if (!origin) {
      return { Vary: 'Origin' };
    }
    if (allowedOrigins.includes(origin)) {
      return {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
        'Access-Control-Allow-Headers': 'Authorization, X-API-Key, If-None-Match, Content-Type',
        'Access-Control-Expose-Headers':
          'ETag, X-Icon-Integrity, X-Icon-Name, X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset',
        'Access-Control-Max-Age': '86400',
        Vary: 'Origin',
      };
    }
    return null;
  }

  function jsonResponse(
    body: unknown,
    status: number,
    extraHeaders: Record<string, string>
  ): Response {
    return new Response(JSON.stringify(body), {
      status,
      headers: {
        ...BASE_SECURITY_HEADERS,
        'Content-Type': 'application/json; charset=utf-8',
        ...extraHeaders,
      },
    });
  }

  return async function handleRequest(req: Request): Promise<Response> {
    const corsHeaders = resolveCorsHeaders(req);
    if (corsHeaders === null) {
      return jsonResponse({ error: 'Origin not allowed by CORS policy' }, 403, {});
    }

    if (req.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: { ...BASE_SECURITY_HEADERS, ...corsHeaders },
      });
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return jsonResponse({ error: 'Method Not Allowed' }, 405, {
        ...corsHeaders,
        Allow: 'GET, HEAD, OPTIONS',
      });
    }

    // Sliding-window per-IP rate limiting
    const now = Date.now();
    const clientIp =
      req.headers.get('cf-connecting-ip') ||
      req.headers.get('x-nf-client-connection-ip') ||
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      'anonymous';

    if (buckets.size > 5000) {
      for (const [k, v] of buckets) {
        if (v.resetAt <= now) buckets.delete(k);
      }
    }

    let bucket = buckets.get(clientIp);
    if (!bucket || bucket.resetAt <= now) {
      bucket = { count: 0, resetAt: now + 60_000 };
      buckets.set(clientIp, bucket);
    }
    bucket.count += 1;

    const remaining = Math.max(0, rateLimit - bucket.count);
    const resetSec = Math.ceil((bucket.resetAt - now) / 1000);
    const rateHeaders: Record<string, string> = {
      'X-RateLimit-Limit': String(rateLimit),
      'X-RateLimit-Remaining': String(remaining),
      'X-RateLimit-Reset': String(resetSec),
    };

    if (bucket.count > rateLimit) {
      return jsonResponse(
        { error: 'Rate limit exceeded', retryAfterSeconds: resetSec },
        429,
        {
          ...corsHeaders,
          ...rateHeaders,
          'Retry-After': String(resetSec),
        }
      );
    }

    // Optional API-key authentication gate
    if (apiKeys.length > 0) {
      const authHeader = req.headers.get('authorization') ?? '';
      const bearerToken = authHeader.toLowerCase().startsWith('bearer ')
        ? authHeader.slice(7).trim()
        : '';
      const candidate = bearerToken || (req.headers.get('x-api-key') ?? '').trim();
      const authorized =
        candidate.length > 0 && apiKeys.some((validKey) => timingSafeEqualStr(candidate, validKey));

      if (!authorized) {
        return jsonResponse(
          { error: 'Unauthorized: valid API key required via Authorization Bearer or X-API-Key' },
          401,
          {
            ...corsHeaders,
            ...rateHeaders,
            'WWW-Authenticate': 'Bearer realm="neo-weather-icons"',
          }
        );
      }
    }

    const url = new URL(req.url);
    let pathname = url.pathname;
    if (basePath && pathname.startsWith(basePath)) {
      pathname = pathname.slice(basePath.length) || '/';
    }

    // 1. Discovery / Health endpoint
    if (pathname === '/' || pathname === '/v1/health') {
      return jsonResponse(
        {
          service: 'neo-weather-icons-edge-api',
          version: NEO_WEATHER_MANIFEST.version,
          count: NEO_WEATHER_MANIFEST.count,
          endpoints: {
            manifest: '/v1/icons',
            iconByName: '/v1/icon/{name}.svg?size=48&prefix=wx',
            iconByWmo: '/v1/wmo/{code}.svg?isDay=1',
            sprite: '/v1/sprite.svg',
          },
        },
        200,
        {
          ...corsHeaders,
          ...rateHeaders,
          'Cache-Control': 'public, max-age=300',
        }
      );
    }

    // 2. Full JSON Manifest (with SHA-384 SRI hashes & WMO mappings)
    if (pathname === '/v1/icons' || pathname === '/v1/manifest.json') {
      return jsonResponse(NEO_WEATHER_MANIFEST, 200, {
        ...corsHeaders,
        ...rateHeaders,
        'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
      });
    }

    // 3. Combined SVG Symbol Sprite
    if (pathname === '/v1/sprite.svg') {
      const etag = NEO_WEATHER_MANIFEST.sprite.etag;
      if (req.headers.get('if-none-match') === etag) {
        return new Response(null, {
          status: 304,
          headers: {
            ...BASE_SECURITY_HEADERS,
            ...corsHeaders,
            ...rateHeaders,
            ETag: etag,
          },
        });
      }
      return new Response(req.method === 'HEAD' ? null : NEO_WEATHER_SPRITE_SVG, {
        status: 200,
        headers: {
          ...BASE_SECURITY_HEADERS,
          ...corsHeaders,
          ...rateHeaders,
          'Content-Type': 'image/svg+xml; charset=utf-8',
          'Content-Security-Policy': SVG_CSP_HEADER,
          'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable',
          ETag: etag,
          'X-Icon-Integrity': NEO_WEATHER_MANIFEST.sprite.integrity,
        },
      });
    }

    // Helper to serve a resolved icon as SVG or JSON
    const serveIcon = (iconName: NeoWeatherIconName, asJson: boolean): Response => {
      const sizeParam = url.searchParams.get('size');
      const prefixParam = url.searchParams.get('prefix');

      let size = 48;
      if (sizeParam !== null) {
        const parsed = Number(sizeParam);
        if (!Number.isInteger(parsed) || parsed < 8 || parsed > 512) {
          return jsonResponse(
            { error: 'Invalid "size" query parameter. Expected integer between 8 and 512.' },
            400,
            { ...corsHeaders, ...rateHeaders }
          );
        }
        size = parsed;
      }

      let idPrefix: string | undefined;
      if (prefixParam !== null) {
        if (!/^[a-zA-Z0-9_-]{1,24}$/.test(prefixParam)) {
          return jsonResponse(
            {
              error:
                'Invalid "prefix" query parameter. Expected 1-24 alphanumeric, hyphen, or underscore characters.',
            },
            400,
            { ...corsHeaders, ...rateHeaders }
          );
        }
        idPrefix = prefixParam;
      }

      const meta = getIconMeta(iconName);
      const isCanonicalUnmodified = size === 48 && idPrefix === undefined;
      const etag = isCanonicalUnmodified
        ? meta.etag
        : `"${meta.etag.replace(/"/g, '')}-${size}-${idPrefix ?? 'raw'}"`;

      if (req.headers.get('if-none-match') === etag) {
        return new Response(null, {
          status: 304,
          headers: {
            ...BASE_SECURITY_HEADERS,
            ...corsHeaders,
            ...rateHeaders,
            ETag: etag,
            'X-Icon-Name': iconName,
          },
        });
      }

      const svg = isCanonicalUnmodified
        ? getWeatherIconSvg(iconName)
        : getWeatherIconSvg(iconName, { size, idPrefix });

      if (asJson) {
        return jsonResponse(
          {
            ...meta,
            requestedSize: size,
            svg,
          },
          200,
          {
            ...corsHeaders,
            ...rateHeaders,
            ETag: etag,
            'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable',
          }
        );
      }

      return new Response(req.method === 'HEAD' ? null : svg, {
        status: 200,
        headers: {
          ...BASE_SECURITY_HEADERS,
          ...corsHeaders,
          ...rateHeaders,
          'Content-Type': 'image/svg+xml; charset=utf-8',
          'Content-Security-Policy': SVG_CSP_HEADER,
          'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable',
          ETag: etag,
          'X-Icon-Name': iconName,
          ...(isCanonicalUnmodified ? { 'X-Icon-Integrity': meta.integrity } : {}),
        },
      });
    };

    // 4. Direct icon lookup: /v1/icon/:slug(.svg|.json)
    const iconMatch = pathname.match(/^\/v1\/icon\/([a-z0-9-]+?)(?:\.(svg|json))?$/);
    if (iconMatch) {
      const slug = iconMatch[1];
      const ext = iconMatch[2] ?? 'svg';
      if (!isNeoWeatherIconName(slug)) {
        return jsonResponse(
          { error: `Icon "${slug}" not found`, availableIconsUrl: '/v1/icons' },
          404,
          { ...corsHeaders, ...rateHeaders }
        );
      }
      return serveIcon(slug, ext === 'json');
    }

    // 5. WMO code resolver: /v1/wmo/:code(.svg|.json)?isDay=1&preset=...
    const wmoMatch = pathname.match(/^\/v1\/wmo\/(\d{1,2})(?:\.(svg|json))?$/);
    if (wmoMatch) {
      const code = Number(wmoMatch[1]);
      const ext = wmoMatch[2] ?? 'svg';
      const dayRaw = url.searchParams.get('isDay') ?? url.searchParams.get('day') ?? '1';
      const isDay = !(dayRaw === '0' || dayRaw.toLowerCase() === 'false' || dayRaw.toLowerCase() === 'night');

      const presetRaw = url.searchParams.get('preset');
      let preset: NeoWeatherPreset | undefined;
      if (presetRaw !== null) {
        if (!VALID_PRESETS.has(presetRaw as NeoWeatherPreset)) {
          return jsonResponse(
            { error: `Invalid preset "${presetRaw}".` },
            400,
            { ...corsHeaders, ...rateHeaders }
          );
        }
        preset = presetRaw as NeoWeatherPreset;
      }

      const resolvedName = resolveWmoIconName(code, { isDay, preset });
      return serveIcon(resolvedName, ext === 'json');
    }

    return jsonResponse({ error: 'Route not found' }, 404, {
      ...corsHeaders,
      ...rateHeaders,
    });
  };
}

/**
 * Ready-to-deploy default Edge handler reading security policy from `env` or `process.env`.
 */
export function createEdgeHandlerFromEnv(env: Record<string, string | undefined> = {}) {
  const originsRaw = env.ALLOWED_ORIGINS?.trim();
  const keysRaw = env.NEO_WEATHER_API_KEYS?.trim();
  const limitRaw = env.RATE_LIMIT_PER_MINUTE ? Number(env.RATE_LIMIT_PER_MINUTE) : undefined;

  return createNeoWeatherApiHandler({
    allowedOrigins: originsRaw ? originsRaw.split(',').map((s) => s.trim()) : ['*'],
    apiKeys: keysRaw ? keysRaw.split(',').map((s) => s.trim()) : [],
    rateLimitPerMinute: Number.isFinite(limitRaw) ? limitRaw : 240,
    basePath: env.BASE_PATH ?? '',
  });
}

export default {
  async fetch(request: Request, env?: Record<string, string | undefined>): Promise<Response> {
    return createEdgeHandlerFromEnv(env ?? {})(request);
  },
};
