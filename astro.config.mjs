import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://bhuma.gozaika.in',
  output: 'static',
  trailingSlash: 'ignore',
  redirects: { '/journeys/schools': '/journeys/' },
  build: { format: 'directory', inlineStylesheets: 'always' },
  vite: { build: { chunkSizeWarningLimit: 900 } }
});
