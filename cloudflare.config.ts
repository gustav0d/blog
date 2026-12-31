import { defineConfig, triggers } from 'cf/config';

// Assets-only Worker under gusdantas.dev/blog. CI deploys main; manual: pnpm build && pnpm run deploy
export default defineConfig({
  worker: {
    name: 'gusdantas-blog',
    compatibilityDate: '2026-12-22',
    assets: { basePath: '/blog' },
    // routes take precedence over the main site's custom domain
    triggers: ['gusdantas.dev', 'www.gusdantas.dev'].map((host) =>
      triggers.fetch({ pattern: `${host}/blog*`, zone: 'gusdantas.dev' }),
    ),
  },
});
