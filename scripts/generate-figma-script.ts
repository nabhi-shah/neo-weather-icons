import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { NEO_WEATHER_ICONS, NEO_WEATHER_MANIFEST } from '../src/index';

const ROOT = join(import.meta.dir, '..');
const FIGMA_DIR = join(ROOT, 'figma');
mkdirSync(FIGMA_DIR, { recursive: true });

const iconsPayload = NEO_WEATHER_MANIFEST.icons.map((meta) => ({
  name: meta.name,
  label: meta.label,
  category: meta.category,
  timeOfDay: meta.timeOfDay,
  wmoCodes: meta.wmoCodes,
  svg: NEO_WEATHER_ICONS[meta.name],
}));

const heroSvg = NEO_WEATHER_ICONS['partly-cloudy-day'].replace(
  'viewBox="3.81 -6.02 43.13 43.13"',
  'viewBox="5.4 0.42 40 40"'
);

const scriptContent = `// Neo Weather Icons — Complete Figma Community File Generator
// Builds:
//   1. "🖼️ Cover" — 1920x960 atmospheric weather gradient thumbnail + centered hero icon
//   2. "🌤️ Weather Icons (27)" — Local Variable Tokens + 27 reusable 48x48 Weather Icon Components + Showcase Grid
//   3. "📖 Overview & API" — Getting Started, npm SDK, Secure Edge API & WMO Code Cheat Sheet

const ICONS = ${JSON.stringify(iconsPayload, null, 2)};
const HERO_SVG = ${JSON.stringify(heroSvg)};

await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
await figma.loadFontAsync({ family: 'Inter', style: 'Medium' });
await figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' });
await figma.loadFontAsync({ family: 'Inter', style: 'Bold' });

// 1. Variable Tokens (Dark Sky & Daylight modes)
const existingColls = await figma.variables.getLocalVariableCollectionsAsync();
let colorColl = existingColls.find(c => c.name === 'Neo Weather Tokens');
if (!colorColl) {
  colorColl = figma.variables.createVariableCollection('Neo Weather Tokens');
  colorColl.renameMode(colorColl.modes[0].modeId, 'Dark Sky');
  const lightModeId = colorColl.addMode('Daylight');

  const mkColor = (name, darkRgb, lightRgb, scopes, cssVar) => {
    const v = figma.variables.createVariable(name, colorColl, 'COLOR');
    v.setValueForMode(colorColl.modes[0].modeId, darkRgb);
    v.setValueForMode(lightModeId, lightRgb);
    v.scopes = scopes;
    v.setVariableCodeSyntax('WEB', \`var(\${cssVar})\`);
    return v;
  };

  mkColor('color/bg/canvas', { r: 0.043, g: 0.098, b: 0.212 }, { r: 0.945, g: 0.969, b: 1.0 }, ['FRAME_FILL'], '--neo-bg-canvas');
  mkColor('color/bg/card', { r: 0.086, g: 0.169, b: 0.341 }, { r: 1.0, g: 1.0, b: 1.0 }, ['FRAME_FILL', 'SHAPE_FILL'], '--neo-bg-card');
  mkColor('color/text/primary', { r: 0.96, g: 0.98, b: 1.0 }, { r: 0.067, g: 0.129, b: 0.255 }, ['TEXT_FILL'], '--neo-text-primary');
  mkColor('color/text/secondary', { r: 0.72, g: 0.82, b: 0.96 }, { r: 0.32, g: 0.43, b: 0.60 }, ['TEXT_FILL'], '--neo-text-secondary');
  mkColor('color/border/subtle', { r: 0.20, g: 0.33, b: 0.56 }, { r: 0.82, g: 0.89, b: 0.98 }, ['STROKE_COLOR'], '--neo-border-subtle');
}

// 2. Pages Setup
const coverPage = figma.root.children[0];
coverPage.name = '🖼️ Cover';

let iconsPage = figma.root.children.find(p => p.name === '🌤️ Weather Icons (27)');
if (!iconsPage) {
  iconsPage = figma.createPage();
  iconsPage.name = '🌤️ Weather Icons (27)';
}

let docsPage = figma.root.children.find(p => p.name === '📖 Overview & API');
if (!docsPage) {
  docsPage = figma.createPage();
  docsPage.name = '📖 Overview & API';
}

// 3. Build Cover Page (1920x960)
await figma.setCurrentPageAsync(coverPage);
for (const n of [...coverPage.children]) n.remove();

const coverFrame = figma.createFrame();
coverFrame.name = 'Thumbnail / 1920x960';
coverFrame.resize(1920, 960);
coverFrame.x = 100;
coverFrame.y = 100;
coverFrame.clipsContent = true;
coverFrame.fills = [
  {
    type: 'GRADIENT_LINEAR',
    gradientTransform: [
      [0.32, 0.94, 0.0],
      [-0.94, 0.32, 0.82]
    ],
    gradientStops: [
      { position: 0, color: { r: 0.078, g: 0.271, b: 0.608, a: 1 } },
      { position: 0.35, color: { r: 0.137, g: 0.408, b: 0.800, a: 1 } },
      { position: 0.70, color: { r: 0.271, g: 0.576, b: 0.937, a: 1 } },
      { position: 1, color: { r: 0.518, g: 0.784, b: 1.000, a: 1 } }
    ]
  }
];

const glowOrb = figma.createEllipse();
glowOrb.name = 'Solar Bloom';
glowOrb.resize(760, 760);
glowOrb.x = (1920 - 760) / 2 - 40;
glowOrb.y = (960 - 760) / 2 - 30;
glowOrb.fills = [
  {
    type: 'GRADIENT_RADIAL',
    gradientTransform: [[0.5, 0, 0.25], [0, 0.5, 0.25]],
    gradientStops: [
      { position: 0, color: { r: 1, g: 0.90, b: 0.62, a: 0.32 } },
      { position: 0.55, color: { r: 0.62, g: 0.84, b: 1, a: 0.12 } },
      { position: 1, color: { r: 0.4, g: 0.75, b: 1, a: 0 } }
    ]
  }
];
coverFrame.appendChild(glowOrb);

const heroNode = figma.createNodeFromSvg(HERO_SVG);
heroNode.name = 'Weather Icon / Partly Cloudy Day';
heroNode.resize(440, 440);
heroNode.x = (1920 - 440) / 2;
heroNode.y = (960 - 440) / 2;
heroNode.effects = [
  {
    type: 'DROP_SHADOW',
    color: { r: 0.04, g: 0.12, b: 0.31, a: 0.32 },
    offset: { x: 0, y: 28 },
    radius: 56,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }
];
coverFrame.appendChild(heroNode);

// 4. Build Weather Icons (27) Component Library Page
await figma.setCurrentPageAsync(iconsPage);
for (const n of [...iconsPage.children]) n.remove();

const showcase = figma.createFrame();
showcase.name = 'Neo Weather Icons — 27 Vector Components';
showcase.layoutMode = 'VERTICAL';
showcase.primaryAxisSizingMode = 'AUTO';
showcase.counterAxisSizingMode = 'AUTO';
showcase.paddingTop = 64;
showcase.paddingBottom = 64;
showcase.paddingLeft = 64;
showcase.paddingRight = 64;
showcase.itemSpacing = 40;
showcase.cornerRadius = 32;
showcase.x = 100;
showcase.y = 100;
showcase.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.118, b: 0.247 } }];

const header = figma.createFrame();
header.name = 'Header';
header.layoutMode = 'VERTICAL';
header.primaryAxisSizingMode = 'AUTO';
header.counterAxisSizingMode = 'AUTO';
header.itemSpacing = 8;
header.fills = [];

const hTitle = figma.createText();
hTitle.fontName = { family: 'Inter', style: 'Bold' };
hTitle.fontSize = 36;
hTitle.characters = 'Neo Weather Icons';
hTitle.fills = [{ type: 'SOLID', color: { r: 0.96, g: 0.98, b: 1 } }];
header.appendChild(hTitle);

const hSub = figma.createText();
hSub.fontName = { family: 'Inter', style: 'Regular' };
hSub.fontSize = 16;
hSub.characters = '27 optimized 48×48 atmospheric vector components · WMO 0–99 mapped · npm & Edge API ready';
hSub.fills = [{ type: 'SOLID', color: { r: 0.70, g: 0.81, b: 0.96 } }];
header.appendChild(hSub);
showcase.appendChild(header);

// Create 27 Main Components outside showcase + place Instances in 9x3 Bento Grid
const grid = figma.createFrame();
grid.name = 'Icon Bento Grid';
grid.layoutMode = 'VERTICAL';
grid.primaryAxisSizingMode = 'AUTO';
grid.counterAxisSizingMode = 'AUTO';
grid.itemSpacing = 16;
grid.fills = [];
showcase.appendChild(grid);

const compIds = [];
let currentRow = null;

for (let i = 0; i < ICONS.length; i++) {
  if (i % 9 === 0) {
    currentRow = figma.createFrame();
    currentRow.name = \`Row \${Math.floor(i / 9) + 1}\`;
    currentRow.layoutMode = 'HORIZONTAL';
    currentRow.primaryAxisSizingMode = 'AUTO';
    currentRow.counterAxisSizingMode = 'AUTO';
    currentRow.itemSpacing = 16;
    currentRow.fills = [];
    grid.appendChild(currentRow);
  }

  const item = ICONS[i];
  const comp = figma.createComponent();
  comp.name = \`Weather Icon / \${item.name}\`;
  comp.description = \`\${item.label} (\${item.timeOfDay}) — WMO codes: \${item.wmoCodes.join(', ') || 'preset'}\`;
  comp.resize(48, 48);
  comp.fills = [];
  comp.clipsContent = false;
  comp.x = 100 + (i % 9) * 80;
  comp.y = 900 + Math.floor(i / 9) * 80;

  const parsedSvg = figma.createNodeFromSvg(item.svg);
  parsedSvg.resize(48, 48);
  for (const child of [...parsedSvg.children]) {
    comp.appendChild(child);
  }
  parsedSvg.remove();
  compIds.push(comp.id);

  // Showcase card holding an Instance of the component
  const card = figma.createFrame();
  card.name = \`Card / \${item.name}\`;
  card.layoutMode = 'VERTICAL';
  card.primaryAxisSizingMode = 'FIXED';
  card.counterAxisSizingMode = 'FIXED';
  card.resize(140, 132);
  card.primaryAxisAlignItems = 'CENTER';
  card.counterAxisAlignItems = 'CENTER';
  card.paddingTop = 20;
  card.paddingBottom = 16;
  card.paddingLeft = 12;
  card.paddingRight = 12;
  card.itemSpacing = 14;
  card.cornerRadius = 20;
  card.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 }, opacity: 0.06 }];
  card.strokes = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 }, opacity: 0.12 }];
  card.strokeWeight = 1;

  const inst = comp.createInstance();
  card.appendChild(inst);

  const lbl = figma.createText();
  lbl.fontName = { family: 'Inter', style: 'Medium' };
  lbl.fontSize = 11;
  lbl.characters = item.name;
  lbl.textAlignHorizontal = 'CENTER';
  lbl.fills = [{ type: 'SOLID', color: { r: 0.86, g: 0.92, b: 1 } }];
  card.appendChild(lbl);

  currentRow.appendChild(card);
}

// 5. Build Overview & API Page
await figma.setCurrentPageAsync(docsPage);
for (const n of [...docsPage.children]) n.remove();

const docCard = figma.createFrame();
docCard.name = 'Overview & Developer Quickstart';
docCard.layoutMode = 'VERTICAL';
docCard.primaryAxisSizingMode = 'AUTO';
docCard.counterAxisSizingMode = 'FIXED';
docCard.resize(960, 100);
docCard.paddingTop = 56;
docCard.paddingBottom = 56;
docCard.paddingLeft = 56;
docCard.paddingRight = 56;
docCard.itemSpacing = 24;
docCard.cornerRadius = 28;
docCard.x = 100;
docCard.y = 100;
docCard.fills = [{ type: 'SOLID', color: { r: 0.055, g: 0.118, b: 0.247 } }];

const addDocText = (text, size, style, rgb) => {
  const t = figma.createText();
  t.fontName = { family: 'Inter', style };
  t.fontSize = size;
  t.characters = text;
  t.fills = [{ type: 'SOLID', color: rgb }];
  docCard.appendChild(t);
  t.resize(848, t.height);
  t.textAutoResize = 'HEIGHT';
  return t;
};

addDocText('Neo Weather Icons — Design & API Guide', 32, 'Bold', { r: 0.96, g: 0.98, b: 1 });
addDocText('27 atmospheric vector weather icons crafted for modern weather apps, widgets, and spatial interfaces. Every icon is SVGO-optimized, collision-safe (globally unique gradient & inner-shadow IDs), mapped to WMO 0–99 weather codes, and verified with SHA-384 Subresource Integrity.', 15, 'Regular', { r: 0.76, g: 0.85, b: 0.98 });
addDocText('1. Install via npm / Bun\\nnpm install neo-weather-icons\\nimport { getWeatherIconByWmo } from "neo-weather-icons";', 14, 'Medium', { r: 0.52, g: 0.80, b: 1 });
addDocText('2. Secure Edge API Endpoints\\n• GET /v1/icons — Full JSON manifest with SHA-384 SRI hashes\\n• GET /v1/icon/{name}.svg?size=48&prefix=wx — Validated SVG with CSP & immutable ETag\\n• GET /v1/wmo/{code}.svg?isDay=1 — Direct Open-Meteo / WMO weather-code resolver\\n• GET /v1/sprite.svg — 7.5 KB gzipped combined SVG symbol sprite', 14, 'Regular', { r: 0.86, g: 0.92, b: 1 });
addDocText('GitHub: https://github.com/nabhi-shah/neo-weather-icons · MIT License', 13, 'Medium', { r: 0.62, g: 0.74, b: 0.92 });

await figma.setCurrentPageAsync(coverPage);
return { success: true, componentCount: compIds.length };
`;

writeFileSync(join(FIGMA_DIR, 'build-figma-community-file.js'), scriptContent, 'utf8');
console.log('Generated full 3-page figma/build-figma-community-file.js');
