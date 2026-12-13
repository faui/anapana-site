import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://anapana.gozaika.in',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'always' },
  vite: { build: { chunkSizeWarningLimit: 900 } }
});
