// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Published on GitHub Pages at https://venkatchm.github.io/personal-site/
// When you move to your own domain, set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://venkatchm.github.io',
  base: '/personal-site',
  integrations: [mdx()],
});
