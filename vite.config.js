import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/index.js'),
      name: 'L.TimeDimension',
      fileName: (format) => `leaflet.timedimension.${format === 'umd' ? 'umd.cjs' : 'es.js'}`,
    },
    rollupOptions: {
      external: ['leaflet'],
      output: {
        globals: {
          leaflet: 'L',
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'style.css') return 'leaflet.timedimension.control.css';
          return assetInfo.name;
        },
      },
    },
    sourcemap: true,
  },
});
