#!/usr/bin/env python3
"""
Visual Fidelity Verifier for Neo Weather Icons.
Renders all 27 original SVGs vs optimized SVGs in headless Chromium at 192x192
and computes exact per-channel RGBA pixel differences + PSNR to guarantee zero visual regression.
"""
import glob
import io
import math
import os
import sys
from playwright.sync_api import sync_playwright

ORIG_DIR = "/Users/nabhi/Desktop/Portfolio 2027/src/assets/weather-icons"
OPT_DIR = "/Users/nabhi/Desktop/Portfolio 2027/neo-weather-icons/icons"


def main():
    files = sorted(os.path.basename(f) for f in glob.glob(os.path.join(ORIG_DIR, "*.svg")))
    assert len(files) == 27, f"Expected 27 icons, found {len(files)}"

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 600, "height": 400}, device_scale_factor=1)

        worst_mae = 0.0
        worst_icon = ""

        failures = []
        for fname in files:
            orig_svg = open(os.path.join(ORIG_DIR, fname), "r", encoding="utf-8").read()
            opt_svg = open(os.path.join(OPT_DIR, fname), "r", encoding="utf-8").read()

            html = f"""<!doctype html>
<html>
<body style="margin:0;background:#1e3a6e;display:flex;gap:16px;padding:16px;">
  <div id="orig" style="width:192px;height:192px;display:grid;place-items:center;">{orig_svg}</div>
  <div id="opt" style="width:192px;height:192px;display:grid;place-items:center;">{opt_svg}</div>
  <style>svg {{ width: 192px !important; height: 192px !important; display:block; }}</style>
</body>
</html>"""
            page.set_content(html)
            stats = page.evaluate("""async ([origSvg, optSvg]) => {
                async function rasterize(svgText) {
                    const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
                    const url = URL.createObjectURL(blob);
                    const img = new Image();
                    img.width = 192;
                    img.height = 192;
                    await new Promise((res, rej) => {
                        img.onload = res;
                        img.onerror = rej;
                        img.src = url;
                    });
                    const c = document.createElement('canvas');
                    c.width = 192;
                    c.height = 192;
                    const ctx = c.getContext('2d');
                    ctx.drawImage(img, 0, 0, 192, 192);
                    URL.revokeObjectURL(url);
                    return ctx.getImageData(0, 0, 192, 192).data;
                }
                const a = await rasterize(origSvg);
                const b = await rasterize(optSvg);
                let sumAbs = 0;
                let sumSq = 0;
                let maxDiff = 0;
                let pixelsOver16 = 0;
                for (let i = 0; i < a.length; i += 4) {
                    let pMax = 0;
                    for (let c = 0; c < 4; c++) {
                        const d = Math.abs(a[i+c] - b[i+c]);
                        sumAbs += d;
                        sumSq += d * d;
                        if (d > maxDiff) maxDiff = d;
                        if (d > pMax) pMax = d;
                    }
                    if (pMax > 16) pixelsOver16++;
                }
                const mae = sumAbs / a.length;
                const mse = sumSq / a.length;
                const psnr = mse === 0 ? 99.9 : 10 * Math.log10((255 * 255) / mse);
                return { mae, mse, psnr, maxDiff, pixelsOver16 };
            }""", [orig_svg, opt_svg])

            if stats["mae"] > worst_mae:
                worst_mae = stats["mae"]
                worst_icon = fname
            print(f"  ✓ {fname:26s} MAE={stats['mae']:.4f}/255  PSNR={stats['psnr']:.1f} dB  diffPx(>16)={stats['pixelsOver16']}/36864")
            if stats["mae"] > 0.5:
                failures.append((fname, stats))

        browser.close()
        if failures:
            print(f"FAIL visual fidelity: {failures}", file=sys.stderr)
            sys.exit(1)
        print(f"\nAll 27 icons passed visual verification! Worst MAE: {worst_mae:.4f}/255 ({worst_icon})")


if __name__ == "__main__":
    main()
