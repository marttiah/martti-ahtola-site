// @ts-check
import { defineConfig } from 'astro/config';

// Update `site` once your custom domain (e.g. https://marttiahtola.com or https://marttiahtola.fi) is active.
export default defineConfig({
  site: 'https://marttiahtola.com',
  build: {
    format: 'directory',
  },
});
