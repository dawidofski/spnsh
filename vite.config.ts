/// <reference types="vitest/config" />
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; media-src 'self' blob:; connect-src 'self'; frame-src https://www.youtube-nocookie.com; object-src 'none'; base-uri 'self'; form-action 'none'";
/** Emits sw.js with the exact file list of this build, so each release has its own cache. */
function offline(): Plugin {
  return {
    name: 'offline', apply: 'build',
    transformIndexHtml: () => [{ tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' }],
    generateBundle: { order: 'post', handler(_o, bundle) {
      const pub = readdirSync('public', { recursive: true }).map((f) => String(f).replaceAll('\\', '/')).filter((f) => !f.startsWith('.') && !f.endsWith('.mp3') && statSync(`public/${f}`).isFile());
      const files = [...new Set([...Object.keys(bundle), ...pub])].filter((f) => f !== 'sw.js' && !f.endsWith('.map') && !f.endsWith('.woff')).sort();
      const h = createHash('sha256');
      for (const f of files) { const b = bundle[f]; h.update(f); h.update(b ? (b.type === 'chunk' ? b.code : b.source) : readFileSync(`public/${f}`)); }
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: readFileSync('src/sw.js', 'utf8').replaceAll('__VERSION__', h.digest('hex').slice(0, 12)).replaceAll('__FILES__', JSON.stringify(files)) });
    } },
  };
}
export default defineConfig({
  base: './', plugins: [react(), offline()],
  build: { target: 'es2022', assetsInlineLimit: 0, chunkSizeWarningLimit: 2500 },
  server: { port: 5199, strictPort: true }, preview: { port: 5198, strictPort: true },
  test: { environment: 'node', include: ['src/**/*.test.{ts,tsx}'], testTimeout: 90000, hookTimeout: 60000 } // interface tests play whole activities, and build servers are slower,
});
