<div align="center">
  <img src="./assets/cover.png" alt="Neo Weather Icons" width="100%" />

  <h1>Neo Weather Icons</h1>
  <p><strong>27 crafted atmospheric vector weather icons for apps, widgets, and design systems.</strong></p>

  <p>
    <a href="https://www.figma.com/design/7nBBZt0uEAv6Zapx1NqSHN/Neo-Weather-Icons"><img src="https://img.shields.io/badge/Figma-Open%20Design%20File-F24E1E?logo=figma&logoColor=white" alt="Open in Figma" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-2563eb.svg" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/icons-27%20vector%20SVGs-0284c7.svg" alt="27 Vector Icons" />
    <img src="https://img.shields.io/badge/grid-48%C3%9748-10b981.svg" alt="48x48 Grid" />
  </p>
</div>

---

## Icon Set (27 Icons)

Designed on a clean `48×48` grid with soft atmospheric gradients and dimensional inner-glow lighting across day, night, rain, snow, storm, and sky phenomena.

<div align="center">
  <img src="./assets/icon-grid-preview.png" alt="All 27 Neo Weather Icons" width="100%" />
</div>

| Preview | Name | Category | Time |Preview | Name | Category | Time |
| :---: | :--- | :--- | :--- | :---: | :--- | :--- | :--- |
| <img src="./icons/clear-day.svg" width="32" height="32" /> | `clear-day` | Clear & Clouds | Day | <img src="./icons/clear-night.svg" width="32" height="32" /> | `clear-night` | Clear & Clouds | Night |
| <img src="./icons/mostly-clear-day.svg" width="32" height="32" /> | `mostly-clear-day` | Clear & Clouds | Day | <img src="./icons/mostly-clear-night.svg" width="32" height="32" /> | `mostly-clear-night` | Clear & Clouds | Night |
| <img src="./icons/partly-cloudy-day.svg" width="32" height="32" /> | `partly-cloudy-day` | Clear & Clouds | Day | <img src="./icons/partly-cloudy-night.svg" width="32" height="32" /> | `partly-cloudy-night` | Clear & Clouds | Night |
| <img src="./icons/cloudy-day.svg" width="32" height="32" /> | `cloudy-day` | Clear & Clouds | Day | <img src="./icons/cloudy-night.svg" width="32" height="32" /> | `cloudy-night` | Clear & Clouds | Night |
| <img src="./icons/overcast-day.svg" width="32" height="32" /> | `overcast-day` | Clear & Clouds | Day | <img src="./icons/overcast-night.svg" width="32" height="32" /> | `overcast-night` | Clear & Clouds | Night |
| <img src="./icons/fog-day.svg" width="32" height="32" /> | `fog-day` | Atmosphere | Day | <img src="./icons/fog-night.svg" width="32" height="32" /> | `fog-night` | Atmosphere | Night |
| <img src="./icons/drizzle-day.svg" width="32" height="32" /> | `drizzle-day` | Rain | Day | <img src="./icons/drizzle-night.svg" width="32" height="32" /> | `drizzle-night` | Rain | Night |
| <img src="./icons/rain-day.svg" width="32" height="32" /> | `rain-day` | Rain | Day | <img src="./icons/rain-night.svg" width="32" height="32" /> | `rain-night` | Rain | Night |
| <img src="./icons/rain-showers-day.svg" width="32" height="32" /> | `rain-showers-day` | Rain | Day | <img src="./icons/rain-showers-night.svg" width="32" height="32" /> | `rain-showers-night` | Rain | Night |
| <img src="./icons/snow-day.svg" width="32" height="32" /> | `snow-day` | Snow & Ice | Day | <img src="./icons/snow-night.svg" width="32" height="32" /> | `snow-night` | Snow & Ice | Night |
| <img src="./icons/rainbow-day.svg" width="32" height="32" /> | `rainbow-day` | Phenomena | Day | <img src="./icons/rainbow-night.svg" width="32" height="32" /> | `rainbow-night` | Phenomena | Night |
| <img src="./icons/heavy-rain.svg" width="32" height="32" /> | `heavy-rain` | Rain | Any | <img src="./icons/thunderstorm.svg" width="32" height="32" /> | `thunderstorm` | Storm | Any |
| <img src="./icons/blizzard.svg" width="32" height="32" /> | `blizzard` | Snow & Ice | Any | <img src="./icons/dust.svg" width="32" height="32" /> | `dust` | Atmosphere | Any |
| <img src="./icons/aurora.svg" width="32" height="32" /> | `aurora` | Phenomena | Night | | | | |

---

## Figma File

[**Open Neo Weather Icons in Figma →**](https://www.figma.com/design/7nBBZt0uEAv6Zapx1NqSHN/Neo-Weather-Icons)

- **27 Reusable `48×48` Vector Components** (`Weather Icon / clear-day` through `Weather Icon / aurora`) with editable linear & radial gradients and native inner shadows
- **1-Click Instance Swap** across specimen cards and weather widget layouts
- **Color, Spacing & Radius Variables** included out of the box

---

## Quick Usage

### 1. Direct CDN (`<img>`, Framer, Webflow, HTML)
Use any icon directly via jsDelivr or grab individual SVGs from [`/icons`](./icons):

```html
<img
  src="https://cdn.jsdelivr.net/gh/nabhi-shah/neo-weather-icons@v1.0.0/icons/partly-cloudy-day.svg"
  width="48"
  height="48"
  alt="Partly Cloudy"
/>
```

Or use the combined `7.5 KB` gzipped SVG sprite ([`dist/sprite.svg`](./dist/sprite.svg)):

```html
<svg width="48" height="48" aria-hidden="true">
  <use href="/sprite.svg#neo-wx-partly-cloudy-day" />
</svg>
```

### 2. React, Astro, Next.js & TypeScript
Install directly from GitHub:

```bash
npm install github:nabhi-shah/neo-weather-icons
# or
bun add github:nabhi-shah/neo-weather-icons
```

```ts
import {
  getWeatherIconSvg,
  getWeatherIconByWmo,
  partlyCloudyDaySvg,
} from 'neo-weather-icons';

// Get an icon by name
const svg = getWeatherIconSvg('partly-cloudy-day', { size: 48 });

// Or auto-pick from live Open-Meteo / WMO weather codes (0–99) + day/night
const liveSvg = getWeatherIconByWmo(2, { isDay: true, size: 48 });
```

### 3. Optional Edge API (Cloudflare Workers / Netlify Edge)
If you want an API endpoint that resolves weather conditions automatically (`/v1/icon/partly-cloudy-day.svg` or `/v1/wmo/2.svg?isDay=1`), deploy directly with [`wrangler.toml`](./wrangler.toml) or [`netlify.toml`](./netlify.toml).

---

## License

[MIT](./LICENSE) © [Nabhi Shah](https://nabhi.site)
