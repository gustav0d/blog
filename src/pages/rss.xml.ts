import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import sanitizeHtml from 'sanitize-html';
import MarkdownIt from 'markdown-it';

import { BASE, SITE, withBase } from '../config';

const parser = new MarkdownIt();

export async function GET() {
  const posts = await getCollection('blog', ({ data }) => !data.hidden);

  const items = posts
    .filter((post) => !post.data.hidden)
    .sort(
      (a, b) =>
        new Date(b.data.pubDate).getTime() - new Date(a.data.pubDate).getTime(),
    )
    .map(({ data, body }) => ({
      link: withBase(`/${data.slug}`),
      title: data.title,
      description: data.description,
      pubDate: data.pubDate,
      content: sanitizeHtml(parser.render(body || ''), {
        allowedTags: [
          'img',
          'a',
          'p',
          'strong',
          'b',
          'i',
          'em',
          'hr',
          'h1',
          'h2',
          'h3',
          'h4',
          'h5',
          'h6',
          'ul',
          'li',
          'code',
          'pre',
          'table',
          'tr',
          'td',
          'thead',
          'tbody',
          'th',
          'blockquote',
        ],
      }),
    }));

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: new URL(BASE, SITE.website).href,
    items,
    stylesheet: withBase('/rss.xsl'),
  });
}
