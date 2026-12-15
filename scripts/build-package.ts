import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const ROOT = join(import.meta.dir, '..');
const ICONS_DIR = join(ROOT, 'icons');
const GEN_DIR = join(ROOT, 'src', 'generated');
const DIST_DIR = join(ROOT, 'dist');

mkdirSync(GEN_DIR, { recursive: true });
mkdirSync(DIST_DIR, { recursive: true });

interface IconCatalogMeta {
  label: string;
  category: 'clear-clouds' | 'atmosphere' | 'rain' | 'storm' | 'snow' | 'phenomena';
  timeOfDay: 'day' | 'night' | 'neutral';
  wmoCodes: number[];
  tags: string[];
}

const CATALOG_META: Record<string, IconCatalogMeta> = {
  'clear-day': {
    label: 'Clear Day',
    category: 'clear-clouds',
    timeOfDay: 'day',
    wmoCodes: [0],
    tags: ['sun', 'sunny', 'clear', 'day', 'bright'],
  },
  'clear-night': {
    label: 'Clear Night',
    category: 'clear-clouds',
    timeOfDay: 'night',
    wmoCodes: [0],
    tags: ['moon', 'crescent', 'clear', 'night', 'starry'],
  },
  'mostly-clear-day': {
    label: 'Mostly Clear Day',
    category: 'clear-clouds',
    timeOfDay: 'day',
    wmoCodes: [1],
    tags: ['sun', 'cloud', 'fair', 'mostly-sunny', 'day'],
  },
  'mostly-clear-night': {
    label: 'Mostly Clear Night',
    category: 'clear-clouds',
    timeOfDay: 'night',
    wmoCodes: [1],
    tags: ['moon', 'cloud', 'fair', 'mostly-clear', 'night'],
  },
  'partly-cloudy-day': {
    label: 'Partly Cloudy Day',
    category: 'clear-clouds',
    timeOfDay: 'day',
    wmoCodes: [2],
    tags: ['sun', 'cloud', 'partly-cloudy', 'day'],
  },
  'partly-cloudy-night': {
    label: 'Partly Cloudy Night',
    category: 'clear-clouds',
    timeOfDay: 'night',
    wmoCodes: [2],
    tags: ['moon', 'cloud', 'partly-cloudy', 'night'],
  },
  'cloudy-day': {
    label: 'Cloudy Day',
    category: 'clear-clouds',
    timeOfDay: 'day',
    wmoCodes: [2, 3],
    tags: ['cloud', 'cloudy', 'day'],
  },
  'cloudy-night': {
    label: 'Cloudy Night',
    category: 'clear-clouds',
    timeOfDay: 'night',
    wmoCodes: [2, 3],
    tags: ['cloud', 'cloudy', 'night'],
  },
  'overcast-day': {
    label: 'Overcast Day',
    category: 'clear-clouds',
    timeOfDay: 'day',
    wmoCodes: [3],
    tags: ['clouds', 'overcast', 'layered', 'day'],
  },
  'overcast-night': {
    label: 'Overcast Night',
    category: 'clear-clouds',
    timeOfDay: 'night',
    wmoCodes: [3],
    tags: ['clouds', 'overcast', 'layered', 'night'],
  },
  'fog-day': {
    label: 'Fog Day',
    category: 'atmosphere',
    timeOfDay: 'day',
    wmoCodes: [45, 48],
    tags: ['fog', 'mist', 'haze', 'sun', 'day'],
  },
  'fog-night': {
    label: 'Fog Night',
    category: 'atmosphere',
    timeOfDay: 'night',
    wmoCodes: [45, 48],
    tags: ['fog', 'mist', 'haze', 'moon', 'night'],
  },
  dust: {
    label: 'Dust & Sand Haze',
    category: 'atmosphere',
    timeOfDay: 'neutral',
    wmoCodes: [],
    tags: ['dust', 'sand', 'haze', 'smoke', 'air-quality'],
  },
  'drizzle-day': {
    label: 'Drizzle Day',
    category: 'rain',
    timeOfDay: 'day',
    wmoCodes: [51, 53, 55, 56, 57],
    tags: ['drizzle', 'light-rain', 'mist', 'day'],
  },
  'drizzle-night': {
    label: 'Drizzle Night',
    category: 'rain',
    timeOfDay: 'night',
    wmoCodes: [51, 53, 55, 56, 57],
    tags: ['drizzle', 'light-rain', 'mist', 'night'],
  },
  'rain-day': {
    label: 'Rain Day',
    category: 'rain',
    timeOfDay: 'day',
    wmoCodes: [61],
    tags: ['rain', 'moderate-rain', 'drops', 'day'],
  },
  'rain-night': {
    label: 'Rain Night',
    category: 'rain',
    timeOfDay: 'night',
    wmoCodes: [61],
    tags: ['rain', 'moderate-rain', 'drops', 'night'],
  },
  'rain-showers-day': {
    label: 'Rain Showers Day',
    category: 'rain',
    timeOfDay: 'day',
    wmoCodes: [80, 81, 82],
    tags: ['showers', 'sunshower', 'rain', 'sun', 'day'],
  },
  'rain-showers-night': {
    label: 'Rain Showers Night',
    category: 'rain',
    timeOfDay: 'night',
    wmoCodes: [80, 81, 82],
    tags: ['showers', 'rain', 'moon', 'night'],
  },
  'heavy-rain': {
    label: 'Heavy Rain / Downpour',
    category: 'rain',
    timeOfDay: 'neutral',
    wmoCodes: [63, 65, 66, 67],
    tags: ['heavy-rain', 'downpour', 'torrential', 'rain'],
  },
  thunderstorm: {
    label: 'Thunderstorm',
    category: 'storm',
    timeOfDay: 'neutral',
    wmoCodes: [95, 96, 99],
    tags: ['thunderstorm', 'lightning', 'bolt', 'storm', 'thunder'],
  },
  'snow-day': {
    label: 'Snow Day',
    category: 'snow',
    timeOfDay: 'day',
    wmoCodes: [71, 73, 77, 85],
    tags: ['snow', 'flurries', 'winter', 'flakes', 'day'],
  },
  'snow-night': {
    label: 'Snow Night',
    category: 'snow',
    timeOfDay: 'night',
    wmoCodes: [71, 73, 77, 85],
    tags: ['snow', 'flurries', 'winter', 'flakes', 'night'],
  },
  blizzard: {
    label: 'Blizzard / Heavy Snow',
    category: 'snow',
    timeOfDay: 'neutral',
    wmoCodes: [75, 86],
    tags: ['blizzard', 'snowflake', 'ice', 'freeze', 'heavy-snow'],
  },
  'rainbow-day': {
    label: 'Rainbow Day',
    category: 'phenomena',
    timeOfDay: 'day',
    wmoCodes: [],
    tags: ['rainbow', 'sunshower', 'arc', 'day'],
  },
  'rainbow-night': {
    label: 'Rainbow Night',
    category: 'phenomena',
    timeOfDay: 'night',
    wmoCodes: [],
    tags: ['moonbow', 'rainbow', 'arc', 'night'],
  },
  aurora: {
    label: 'Aurora Borealis',
    category: 'phenomena',
    timeOfDay: 'night',
    wmoCodes: [],
    tags: ['aurora', 'northern-lights', 'polar', 'night'],
  },
};

function toCamelCase(slug: string): string {
  return slug.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
}

const files = readdirSync(ICONS_DIR)
  .filter((f) => f.endsWith('.svg'))
  .sort();

const manifestIcons: Array<Record<string, unknown>> = [];
const symbolEntries: string[] = [];
const hoistedDefs: string[] = [];
const tsExports: string[] = [];
const mapEntries: string[] = [];

for (const file of files) {
  const slug = file.replace(/\.svg$/, '');
  const meta = CATALOG_META[slug];
  if (!meta) {
    throw new Error(`Missing catalog metadata for icon: ${slug}`);
  }

  const svg = readFileSync(join(ICONS_DIR, file), 'utf8').trim();
  const bytes = Buffer.byteLength(svg, 'utf8');
  const gzipBytes = gzipSync(Buffer.from(svg, 'utf8')).byteLength;
  const sha256 = createHash('sha256').update(svg).digest('hex');
  const sha384 = createHash('sha384').update(svg).digest('base64');
  const integrity = `sha384-${sha384}`;
  const etag = `"${sha256.slice(0, 32)}"`;

  const vbMatch = svg.match(/\bviewBox="([^"]+)"/);
  const viewBox = vbMatch ? vbMatch[1] : '0 0 48 48';

  // Extract <defs>...</defs> and body for SVG sprite
  let inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  const defsMatch = inner.match(/<defs>([\s\S]*?)<\/defs>/);
  if (defsMatch) {
    hoistedDefs.push(defsMatch[1]);
    inner = inner.replace(/<defs>[\s\S]*?<\/defs>/, '');
  }
  symbolEntries.push(`<symbol id="neo-wx-${slug}" viewBox="${viewBox}" fill="none">${inner}</symbol>`);

  const constName = `${toCamelCase(slug)}Svg`;
  tsExports.push(`export const ${constName} = ${JSON.stringify(svg)};`);
  mapEntries.push(`  ${JSON.stringify(slug)}: ${constName},`);

  manifestIcons.push({
    name: slug,
    label: meta.label,
    category: meta.category,
    timeOfDay: meta.timeOfDay,
    wmoCodes: meta.wmoCodes,
    tags: meta.tags,
    viewBox,
    width: 48,
    height: 48,
    bytes,
    gzipBytes,
    etag,
    integrity,
    path: `icons/${file}`,
    symbolId: `neo-wx-${slug}`,
  });
}

const spriteSvg =
  `<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">` +
  `<defs>${hoistedDefs.join('')}</defs>` +
  symbolEntries.join('') +
  `</svg>\n`;

const spriteSha384 = createHash('sha384').update(spriteSvg.trim()).digest('base64');
const spriteSha256 = createHash('sha256').update(spriteSvg.trim()).digest('hex');

const manifest = {
  package: 'neo-weather-icons',
  version: '1.0.0',
  count: manifestIcons.length,
  sprite: {
    path: 'dist/sprite.svg',
    bytes: Buffer.byteLength(spriteSvg, 'utf8'),
    gzipBytes: gzipSync(Buffer.from(spriteSvg, 'utf8')).byteLength,
    etag: `"${spriteSha256.slice(0, 32)}"`,
    integrity: `sha384-${spriteSha384}`,
  },
  icons: manifestIcons,
};

writeFileSync(join(DIST_DIR, 'sprite.svg'), spriteSvg, 'utf8');
writeFileSync(join(DIST_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

const slugsUnion = manifestIcons.map((i) => JSON.stringify(i.name)).join(' | ');

const generatedTs = `// AUTO-GENERATED BY scripts/build-package.ts — DO NOT EDIT MANUALLY
export type NeoWeatherIconName = ${slugsUnion};

export interface NeoWeatherIconManifestEntry {
  name: NeoWeatherIconName;
  label: string;
  category: 'clear-clouds' | 'atmosphere' | 'rain' | 'storm' | 'snow' | 'phenomena';
  timeOfDay: 'day' | 'night' | 'neutral';
  wmoCodes: number[];
  tags: string[];
  viewBox: string;
  width: number;
  height: number;
  bytes: number;
  gzipBytes: number;
  etag: string;
  integrity: string;
  path: string;
  symbolId: string;
}

${tsExports.join('\n')}

export const NEO_WEATHER_ICONS: Record<NeoWeatherIconName, string> = {
${mapEntries.join('\n')}
};

export const NEO_WEATHER_ICON_NAMES = Object.freeze(
  Object.keys(NEO_WEATHER_ICONS) as NeoWeatherIconName[]
);

export const NEO_WEATHER_MANIFEST = ${JSON.stringify(manifest, null, 2)} as const;

export const NEO_WEATHER_SPRITE_SVG = ${JSON.stringify(spriteSvg.trim())};
`;

writeFileSync(join(GEN_DIR, 'icons.ts'), generatedTs, 'utf8');
console.log(
  `Generated src/generated/icons.ts, dist/manifest.json (${manifest.count} icons), and dist/sprite.svg (${manifest.sprite.bytes.toLocaleString()} B, ${manifest.sprite.gzipBytes.toLocaleString()} B gzip)`
);
