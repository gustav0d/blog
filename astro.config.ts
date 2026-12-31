import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypePrettyCode from 'rehype-pretty-code';
import { rehypePluginLinkHeading } from './plugins/rehypePluginLinkHeading';
import { rehypePluginTableWrapper } from './plugins/rehypePluginTableWrapper';
import { remarkPluginReadingTime } from './plugins/remarkPluginReadingTime';
import { BASE, SITE } from './src/config';

const disableSitemap = ['/blog/hidden'];

// https://astro.build/config
export default defineConfig({
  site: SITE.website,
  base: BASE,
  integrations: [
    sitemap({
      filter: (page) => {
        try {
          const url = new URL(page);
          const shouldAdd = disableSitemap.every(
            (path) => !url.pathname.startsWith(path),
          );
          return shouldAdd;
        } catch (err) {
          return false;
        }
      },
    }),
  ],
  output: 'static',
  markdown: {
    syntaxHighlight: false,
    processor: unified({
      remarkPlugins: [remarkMath, remarkPluginReadingTime],
      rehypePlugins: [
        rehypeKatex,
        [
          rehypePrettyCode,
          {
            theme: 'github-light',
            keepBackground: false,
          },
        ],
        rehypePluginLinkHeading,
        rehypePluginTableWrapper,
      ],
    }),
  },
  vite: {
    optimizeDeps: {
      exclude: ['@resvg/resvg-js'],
    },
  },
});
