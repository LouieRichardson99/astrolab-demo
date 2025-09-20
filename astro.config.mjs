import { defineConfig } from 'astro/config';
import astrolab from 'astrolab-ui';

export default defineConfig({
  integrations: [
    astrolab({
      scripts: ['src/index.ts'],
      stylesheets: ['src/styles.css']
    })
  ]
});
