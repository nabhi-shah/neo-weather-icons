import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, basename } from 'node:path';
import { optimize } from 'svgo';

const SRC_DIR = '/Users/nabhi/Desktop/Portfolio 2027/src/assets/weather-icons';
const OUT_DIR = join(import.meta.dir, '..', 'icons');

const files = readdirSync(OUT_DIR)
  .filter((f) => f.endsWith('.svg'))
  .sort();

let totalOrig = 0;
let totalOpt = 0;

for (const file of files) {
  const origBytes = statSync(join(SRC_DIR, file)).size;
  const prePath = join(OUT_DIR, file);
  const input = readFileSync(prePath, 'utf8');

  const res = optimize(input, {
    path: prePath,
    multipass: true,
    plugins: [
      {
        name: 'preset-default',
        params: {
          overrides: {
            // Keep our deterministic icon-scoped IDs (nwi-*-g0, nwi-*-f0) intact!
            cleanupIds: false,
            removeViewBox: false,
            mergePaths: false,
            // Preserve filter primitives accurately
            removeUselessDefs: true,
            convertPathData: {
              floatPrecision: 3,
              transformPrecision: 4,
              makeArcs: { threshold: 0, tolerance: 0 },
            },
            cleanupNumericValues: {
              floatPrecision: 3,
            },
          },
        },
      },
    ],
  });

  const output = res.data.trim() + '\n';
  writeFileSync(prePath, output, 'utf8');

  const optBytes = Buffer.byteLength(output, 'utf8');
  totalOrig += origBytes;
  totalOpt += optBytes;
}

const savedPct = ((1 - totalOpt / totalOrig) * 100).toFixed(1);
console.log(
  `SVGO pass complete (${files.length} icons): ${totalOrig.toLocaleString()} B -> ${totalOpt.toLocaleString()} B (-${savedPct}% total reduction)`
);
