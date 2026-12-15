import { createHash } from 'node:crypto';
import { describe, expect, test } from 'bun:test';
import {
  getIconMeta,
  getSecureIconAsset,
  getWeatherIconByWmo,
  getWeatherIconSvg,
  NEO_WEATHER_ICONS,
  NEO_WEATHER_ICON_NAMES,
  NEO_WEATHER_MANIFEST,
  NEO_WEATHER_SPRITE_SVG,
  resolveWmoIconName,
} from '../src/index';
import { createNeoWeatherApiHandler } from '../src/edge';

describe('Neo Weather Icons — Catalog & SVG Optimization', () => {
  test('exports all 27 canonical weather icons', () => {
    expect(NEO_WEATHER_ICON_NAMES.length).toBe(27);
    expect(NEO_WEATHER_MANIFEST.count).toBe(27);
    expect(Object.keys(NEO_WEATHER_ICONS).length).toBe(27);
  });

  test('every icon has globally unique internal <defs> IDs across the entire 27-icon library', () => {
    const globalIds = new Set<string>();
    for (const name of NEO_WEATHER_ICON_NAMES) {
      const svg = NEO_WEATHER_ICONS[name];
      expect(svg.startsWith('<svg')).toBe(true);
      expect(svg.endsWith('</svg>')).toBe(true);
      // Verify no legacy <use xlink:href> remains
      expect(svg.includes('xlink:href')).toBe(false);

      for (const match of svg.matchAll(/\bid="([^"]+)"/g)) {
        const id = match[1];
        expect(globalIds.has(id)).toBe(false);
        globalIds.add(id);
      }
    }
    expect(globalIds.size).toBeGreaterThan(40);
  });

  test('SHA-384 Subresource Integrity (SRI) hashes match raw SVG bytes', () => {
    for (const name of NEO_WEATHER_ICON_NAMES) {
      const svg = NEO_WEATHER_ICONS[name];
      const meta = getIconMeta(name);
      const expectedSha384 = `sha384-${createHash('sha384').update(svg).digest('base64')}`;
      expect(meta.integrity).toBe(expectedSha384);

      const asset = getSecureIconAsset(name);
      expect(asset.integrity).toBe(expectedSha384);
      expect(asset.url).toContain(`/icons/${name}.svg`);
    }
  });

  test('combined SVG sprite includes all 27 <symbol> definitions', () => {
    for (const name of NEO_WEATHER_ICON_NAMES) {
      expect(NEO_WEATHER_SPRITE_SVG).toContain(`id="neo-wx-${name}"`);
    }
  });
});

describe('Neo Weather Icons — WMO Resolver & XSS Hardening', () => {
  test('maps WMO weather codes (0-99) and day/night accurately', () => {
    expect(resolveWmoIconName(0, { isDay: true })).toBe('clear-day');
    expect(resolveWmoIconName(0, { isDay: false })).toBe('clear-night');
    expect(resolveWmoIconName(1, { isDay: true })).toBe('mostly-clear-day');
    expect(resolveWmoIconName(2, { isDay: true })).toBe('partly-cloudy-day');
    expect(resolveWmoIconName(2, { isDay: false })).toBe('partly-cloudy-night');
    expect(resolveWmoIconName(3, { isDay: true })).toBe('overcast-day');
    expect(resolveWmoIconName(45, { isDay: false })).toBe('fog-night');
    expect(resolveWmoIconName(53, { isDay: true })).toBe('drizzle-day');
    expect(resolveWmoIconName(61, { isDay: false })).toBe('rain-night');
    expect(resolveWmoIconName(65, { isDay: true })).toBe('heavy-rain');
    expect(resolveWmoIconName(73, { isDay: true })).toBe('snow-day');
    expect(resolveWmoIconName(75, { isDay: false })).toBe('blizzard');
    expect(resolveWmoIconName(80, { isDay: true })).toBe('rain-showers-day');
    expect(resolveWmoIconName(95, { isDay: false })).toBe('thunderstorm');
    expect(resolveWmoIconName(0, { preset: 'aurora' })).toBe('aurora');
    expect(resolveWmoIconName(0, { preset: 'rainbow', isDay: true })).toBe('rainbow-day');
    expect(resolveWmoIconName(0, { preset: 'dust' })).toBe('dust');
  });

  test('escapes XSS vectors in title and className and scopes IDs safely', () => {
    const svg = getWeatherIconByWmo(2, {
      isDay: true,
      size: 64,
      idPrefix: 'card_1',
      title: 'Partly Cloudy"><script>alert(1)</script>',
      className: 'wx-icon" onload="alert(1)',
    });

    expect(svg).toContain('width="64"');
    expect(svg).toContain('height="64"');
    expect(svg).toContain('id="card_1-nwi-pcd-g0"');
    expect(svg).toContain('url(#card_1-nwi-pcd-g0)');
    expect(svg).not.toContain('<script>');
    expect(svg).not.toContain('" onload="');
    expect(svg).toContain('&lt;script&gt;');
  });
});

describe('Neo Weather Icons — Secure Edge API', () => {
  test('serves icon SVG with strict CSP, nosniff, SRI header, and ETag 304 caching', async () => {
    const handler = createNeoWeatherApiHandler();
    const res = await handler(new Request('https://api.example.com/v1/icon/partly-cloudy-day.svg'));
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toBe('image/svg+xml; charset=utf-8');
    expect(res.headers.get('content-security-policy')).toContain("default-src 'none'");
    expect(res.headers.get('x-content-type-options')).toBe('nosniff');
    expect(res.headers.get('x-icon-integrity')).toStartWith('sha384-');

    const etag = res.headers.get('etag')!;
    expect(etag).toBeTruthy();

    const cachedRes = await handler(
      new Request('https://api.example.com/v1/icon/partly-cloudy-day.svg', {
        headers: { 'If-None-Match': etag },
      })
    );
    expect(cachedRes.status).toBe(304);
  });

  test('resolves WMO code endpoint /v1/wmo/95.svg and blocks malformed params', async () => {
    const handler = createNeoWeatherApiHandler();
    const stormRes = await handler(new Request('https://api.example.com/v1/wmo/95.svg?isDay=0'));
    expect(stormRes.status).toBe(200);
    expect(stormRes.headers.get('x-icon-name')).toBe('thunderstorm');

    const badPrefix = await handler(
      new Request('https://api.example.com/v1/icon/clear-day.svg?prefix=<script>')
    );
    expect(badPrefix.status).toBe(400);

    const badSize = await handler(
      new Request('https://api.example.com/v1/icon/clear-day.svg?size=99999')
    );
    expect(badSize.status).toBe(400);

    const traversal = await handler(
      new Request('https://api.example.com/v1/icon/..%2Fpackage.json')
    );
    expect(traversal.status).toBe(404);
  });

  test('enforces CORS origin allowlist, API keys, and IP rate limiting', async () => {
    const lockedHandler = createNeoWeatherApiHandler({
      allowedOrigins: ['https://weather.nabhi.site'],
      apiKeys: ['secret-prod-key-123'],
      rateLimitPerMinute: 2,
    });

    // Disallowed CORS origin -> 403
    const badOrigin = await lockedHandler(
      new Request('https://api.example.com/v1/icon/clear-day.svg', {
        headers: { Origin: 'https://evil.example.org', 'X-API-Key': 'secret-prod-key-123' },
      })
    );
    expect(badOrigin.status).toBe(403);

    // Missing API key -> 401
    const unauth = await lockedHandler(
      new Request('https://api.example.com/v1/icon/clear-day.svg', {
        headers: { Origin: 'https://weather.nabhi.site', 'cf-connecting-ip': '203.0.113.10' },
      })
    );
    expect(unauth.status).toBe(401);

    // Valid API key + allowed origin -> 200
    const ok = await lockedHandler(
      new Request('https://api.example.com/v1/icon/clear-day.svg', {
        headers: {
          Origin: 'https://weather.nabhi.site',
          Authorization: 'Bearer secret-prod-key-123',
          'cf-connecting-ip': '203.0.113.10',
        },
      })
    );
    expect(ok.status).toBe(200);
    expect(ok.headers.get('access-control-allow-origin')).toBe('https://weather.nabhi.site');

    // 3rd request from same IP exceeds rateLimitPerMinute=2 -> 429
    const limited = await lockedHandler(
      new Request('https://api.example.com/v1/icon/clear-day.svg', {
        headers: {
          Origin: 'https://weather.nabhi.site',
          Authorization: 'Bearer secret-prod-key-123',
          'cf-connecting-ip': '203.0.113.10',
        },
      })
    );
    expect(limited.status).toBe(429);
    expect(limited.headers.get('retry-after')).toBeTruthy();
  });
});
