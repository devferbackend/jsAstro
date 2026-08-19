// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// ⚠️ CAMBIA ESTO por tu usuario de GitHub y el nombre de tu repositorio.
// Si el repo se llama `jsAstro`, la web quedará en:
//   https://TU-USUARIO.github.io/jsAstro
const USUARIO_GITHUB = 'TU-USUARIO';
const NOMBRE_REPO = 'jsAstro';

export default defineConfig({
  site: `https://${USUARIO_GITHUB}.github.io`,
  base: `/${NOMBRE_REPO}`,
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: true,
    },
  },
});
