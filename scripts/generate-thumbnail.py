#!/usr/bin/env python3
"""
Renders the Neo Weather Icons hero thumbnail (1920x960 for Figma Community & README,
1280x640 for GitHub Social Preview) and the 27-icon README Bento Grid preview.
Uses OKLab sky interpolation + screen-blended golden solar bloom so yellow+blue never muddy,
and optically centers the hero icon's true geometry bounds.
"""
import glob
import json
import os
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS_DIR = os.path.join(ROOT, "assets")
os.makedirs(ASSETS_DIR, exist_ok=True)

# Optically centered crop of partly-cloudy-day geometry (true content bounds: x=6.8..44.0, y=6.84..34.0)
# Width = 37.2, Height = 27.16 -> square optical viewBox: x=5.4, y=1.82, w=40.0, h=37.2 -> 40x40 at (5.4, 0.42)
RAW_HERO_SVG = open(os.path.join(ROOT, "icons", "partly-cloudy-day.svg"), "r", encoding="utf-8").read()
HERO_SVG = RAW_HERO_SVG.replace('viewBox="3.81 -6.02 43.13 43.13"', 'viewBox="5.4 0.42 40 40"')


def build_thumbnail_html(width: int, height: int) -> str:
    icon_px = int(height * 0.46)
    return f"""<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    width: {width}px;
    height: {height}px;
    overflow: hidden;
  }}
  .canvas {{
    position: relative;
    width: {width}px;
    height: {height}px;
    display: grid;
    place-items: center;
    overflow: hidden;
    /* Pure atmospheric sky gradient interpolated in OKLab for silky color transitions */
    background: linear-gradient(
      165deg in oklab,
      #14459b 0%,
      #2368cc 34%,
      #4593ef 68%,
      #84c8ff 100%
    );
  }}

  /* Screen-blended golden solar bloom centered around the sun + horizon light */
  .sun-bloom {{
    position: absolute;
    inset: 0;
    mix-blend-mode: screen;
    background:
      radial-gradient(34% 52% at 45% 43%, rgba(255, 224, 146, 0.38) 0%, rgba(145, 208, 255, 0.18) 48%, transparent 78%),
      radial-gradient(68% 82% at 80% 92%, rgba(135, 218, 255, 0.34) 0%, transparent 72%);
    pointer-events: none;
  }}

  /* Subtle frosted-glass continuous-squircle pedestal framing the hero icon */
  .hero-stage {{
    position: relative;
    z-index: 2;
    width: {icon_px}px;
    height: {icon_px}px;
    display: grid;
    place-items: center;
    filter:
      drop-shadow(0 {int(height * 0.034)}px {int(height * 0.062)}px rgba(9, 30, 78, 0.34))
      drop-shadow(0 {int(height * 0.010)}px {int(height * 0.020)}px rgba(14, 45, 108, 0.20));
  }}

  .hero-stage svg {{
    width: 100%;
    height: 100%;
    display: block;
    overflow: visible;
  }}
</style>
</head>
<body>
  <div class="canvas">
    <div class="sun-bloom"></div>
    <div class="hero-stage">
      {HERO_SVG}
    </div>
  </div>
</body>
</html>"""


def build_grid_html() -> str:
    manifest = json.load(open(os.path.join(ROOT, "dist", "manifest.json"), "r", encoding="utf-8"))
    cards = []
    for item in manifest["icons"]:
        svg = open(os.path.join(ROOT, item["path"]), "r", encoding="utf-8").read()
        cards.append(f"""
        <div class="card">
          <div class="icon">{svg}</div>
          <div class="name">{item['name']}</div>
        </div>""")
    return f"""<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  body {{
    width: 1440px;
    padding: 56px;
    font-family: ui-rounded, 'SF Pro Rounded', -apple-system, BlinkMacSystemFont, sans-serif;
    background: linear-gradient(155deg in oklab, #0b1936 0%, #122b59 52%, #193d78 100%);
    color: #f4f8ff;
  }}
  .grid {{
    display: grid;
    grid-template-columns: repeat(9, 1fr);
    gap: 16px;
  }}
  .card {{
    background: linear-gradient(180deg, rgba(255,255,255,0.085) 0%, rgba(255,255,255,0.035) 100%);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 20px;
    padding: 20px 10px 14px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    box-shadow: 0 10px 24px rgba(5, 12, 28, 0.25);
  }}
  .icon {{
    width: 56px;
    height: 56px;
    display: grid;
    place-items: center;
    filter: drop-shadow(0 6px 12px rgba(6, 16, 38, 0.32));
  }}
  .icon svg {{
    width: 56px;
    height: 56px;
    display: block;
  }}
  .name {{
    font-size: 11px;
    font-weight: 500;
    color: rgba(226, 238, 255, 0.82);
    text-align: center;
    letter-spacing: -0.01em;
    line-height: 1.2;
    word-break: break-word;
  }}
</style>
</head>
<body>
  <div class="grid">{''.join(cards)}</div>
</body>
</html>"""


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for w, h, name in [
            (1920, 1080, "cover.png"),
        ]:
            page = browser.new_page(viewport={"width": w, "height": h}, device_scale_factor=1)
            page.set_content(build_thumbnail_html(w, h))
            out_path = os.path.join(ASSETS_DIR, name)
            page.screenshot(path=out_path, type="png")
            page.close()
            print(f"Rendered {name} ({os.path.getsize(out_path):,} bytes)")

        grid_page = browser.new_page(viewport={"width": 1440, "height": 540}, device_scale_factor=2)
        grid_page.set_content(build_grid_html())
        grid_out = os.path.join(ASSETS_DIR, "icon-grid-preview.png")
        grid_page.locator("body").screenshot(path=grid_out, type="png")
        grid_page.close()
        print(f"Rendered icon-grid-preview.png ({os.path.getsize(grid_out):,} bytes)")
        browser.close()


if __name__ == "__main__":
    main()
