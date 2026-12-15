import { defineConfig } from 'tsup';

export default defineConfig([
  {
    entry: {
      index: 'src/index.ts',
    },
    format: ['esm', 'cjs'],
    dts: true,
    clean: false,
    minify: false,
    sourcemap: false,
    outDir: 'dist',
  },
  {
    entry: {
      edge: 'src/edge.ts',
    },
    format: ['esm'],
    dts: true,
    clean: false,
    minify: false,
    sourcemap: false,
    outDir: 'dist',
  },
]);
