// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Published on GitHub Pages at https://venkatchm.github.io/
// When you move to your own domain, set `site` to it.
export default defineConfig({
  site: 'https://venkatchm.github.io',
  integrations: [mdx()],
});
