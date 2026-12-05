import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import chat from './api/chat.js';
import reviews from './api/reviews.js';

const resolve = createRequire(import.meta.url).resolve;
const fontPackages = ['@fontsource-variable/dm-sans', '@fontsource-variable/playfair-display'];

function localApi(server) {
  const environment = { ...loadEnv(server.config.mode, server.config.envDir, ''), ...process.env };
  const endpoints = { '/api/chat': chat, '/api/reviews': reviews };
  server.middlewares.use((request, response, next) => {
    const handler = Object.hasOwn(endpoints, request.url) && endpoints[request.url];
    if (!handler) return next();
    handler(request, response, environment).catch(next);
  });
}

export default defineConfig({
  plugins: [react(), { name: 'chil-local-api', configureServer: localApi, configurePreviewServer: localApi }, {
    name: 'chil-font-licenses',
    apply: 'build',
    generateBundle() {
      const licenses = fontPackages.map(name => readFileSync(resolve(`${name}/LICENSE`), 'utf8'));
      this.emitFile({ type: 'asset', fileName: 'font-licenses.txt', source: licenses.join('\n\n') });
    },
  }],
});
