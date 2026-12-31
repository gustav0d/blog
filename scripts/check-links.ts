// Fails when a built page links outside the /blog base path or to a file that doesn't exist.
// Run after `pnpm build`.
import { existsSync, globSync, readFileSync, statSync } from 'node:fs';

const BASE = '/blog';
/** The main site, served by another Worker. */
const OUTSIDE = new Set(['/']);

const resolves = (path: string) => {
  const file = `dist${decodeURI(path.slice(BASE.length))}`;
  return (
    existsSync(file) &&
    (statSync(file).isFile() || existsSync(`${file}/index.html`))
  );
};

const pages = globSync('dist/**/*.html');
const broken = pages.flatMap((page) =>
  [...readFileSync(page, 'utf-8').matchAll(/(?:href|src)="(\/[^"#?]*)/g)]
    .map(([, path]) => path!)
    .filter(
      (path) =>
        !OUTSIDE.has(path) &&
        !((path === BASE || path.startsWith(`${BASE}/`)) && resolves(path)),
    )
    .map((path) => `${page}: ${path}`),
);

if (pages.length === 0 || broken.length > 0) {
  console.error(broken.join('\n') || 'no pages in dist/, build first');
  process.exit(1);
}
console.log(`links ok in ${pages.length} pages`);
