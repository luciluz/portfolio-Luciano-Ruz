import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Si el sitio cambia de dirección, solo hay que tocar estas dos líneas.
export default defineConfig({
  site: 'https://luciluz.github.io',
  base: '/portfolio-Luciano-Ruz/',
  integrations: [mdx()],
  build: { inlineStylesheets: 'always' },
});
