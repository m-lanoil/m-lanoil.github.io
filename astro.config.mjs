import { defineConfig } from 'astro/config';

// User site on GitHub Pages: repo m-lanoil/m-lanoil.github.io serves at the root, so no `base`.
// If this is ever deployed from a differently named repo, set `base: '/<repo-name>'`.
export default defineConfig({
  site: 'https://m-lanoil.github.io',
});
