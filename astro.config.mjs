// @ts-check
import { defineConfig } from 'astro/config';

// Update `site` once your custom domain (e.g. https://ahtola.fi or https://marttiahtola.com) is active.
export default defineConfig({
  site: 'https://ahtola.fi',
  build: {
    format: 'directory',
  },
});
