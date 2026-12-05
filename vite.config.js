import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const resolve = createRequire(import.meta.url).resolve;
const fontPackages = ['@fontsource-variable/dm-sans', '@fontsource-variable/playfair-display'];

export default defineConfig({
  plugins: [react(), {
    name: 'chil-font-licenses',
    apply: 'build',
    generateBundle() {
      const licenses = fontPackages.map(name => readFileSync(resolve(`${name}/LICENSE`), 'utf8'));
      this.emitFile({ type: 'asset', fileName: 'font-licenses.txt', source: licenses.join('\n\n') });
    },
  }],
});
