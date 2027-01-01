/** Path the blog is served under. */
export const BASE = '/blog';

/** Astro's `base` does not rewrite hand-written links, so they go through here. */
export const withBase = (path: `/${string}`) =>
  path === '/' ? BASE : `${BASE}${path}`;

export const SITE = {
  title: "gusdantas' place",
  website: 'https://gusdantas.dev',
  description: 'The place where I share some of my ideas and thoughts',
  author: 'Gustavo Dantas <gusdantas15@gmail.com>',
};

export const GITHUB_PROFILE_URL = 'https://github.com/gustav0d';
export const GITHUB_REPO_URL = `${GITHUB_PROFILE_URL}/blog`;
export const TWITTER_URL = 'https://twitter.com/gusdantas';
export const LINKEDIN_URL =
  'https://www.linkedin.com/in/gustavo-dantas-galote/';

export const linkToMyRepo = (repo: string) => `${GITHUB_PROFILE_URL}/${repo}`;

export const links = [
  {
    name: 'Portfolio',
    href: SITE.website,
  },
  {
    name: 'GitHub',
    href: GITHUB_PROFILE_URL,
  },
  {
    name: 'X/Twitter',
    href: TWITTER_URL,
  },
  {
    name: 'LinkedIn',
    href: LINKEDIN_URL,
  },
];
