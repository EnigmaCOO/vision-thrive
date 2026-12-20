/**
 * Write a static HTML file per route, with that route's real metadata baked
 * into the raw response.
 *
 * Phase D of docs/landing-redesign-plan.md.
 *
 * The client-side hook in src/app/useDocumentMeta.ts is not enough on its
 * own. Link-preview scrapers — Slack, WhatsApp, iMessage, LinkedIn, Facebook,
 * X — fetch the URL and parse the HTML without ever running the app, so on a
 * plain SPA every route shares the one title in index.html. This step gives
 * each route a real file whose <head> is already correct.
 *
 * Cloudflare Pages serves an existing file first and, because dist has no
 * 404.html, answers every other path with index.html (its SPA mode). So
 * /services is answered by dist/services.html, while any route
 * without a file still falls through to the app.
 *
 * Both halves read PAGE_META, so the tags cannot drift apart.
 *
 *   npx tsx scripts/prerender-meta.ts
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { absoluteUrl, PAGE_META, SITE_NAME, SITE_URL } from '../src/app/meta';

const DIST = 'dist';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Remove the tags we are about to replace, so nothing is duplicated. */
const stripExisting = (html: string) =>
  html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="og:[^"]*"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
    .replace(/<script\s+type="application\/ld\+json"[\s\S]*?<\/script>\s*/gi, '');

const headFor = (route: string) => {
  const meta = PAGE_META[route];
  const url = route === '/' ? SITE_URL : `${SITE_URL}${route}`;
  const image = absoluteUrl(meta.image);
  return `<title>${escape(meta.title)}</title>
    <meta name="description" content="${escape(meta.description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:site_name" content="${escape(SITE_NAME)}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escape(meta.title)}" />
    <meta property="og:description" content="${escape(meta.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escape(meta.title)}" />
    <meta name="twitter:description" content="${escape(meta.description)}" />
    <meta name="twitter:image" content="${image}" />${
      meta.jsonLd
        ? `\n    <script type="application/ld+json" id="route-ld">${JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')}</script>`
        : ''
    }`;
};

const template = await readFile(path.join(DIST, 'index.html'), 'utf8');
const routes = Object.keys(PAGE_META);

for (const route of routes) {
  const html = stripExisting(template).replace('</head>', `  ${headFor(route)}\n  </head>`);
  const out =
    route === '/'
      ? path.join(DIST, 'index.html')
      : // `services/branding.html`, not `services/branding/index.html`:
        // Cloudflare serves a .html file at the bare path, while a folder
        // index gets a 308 to the trailing-slash URL, which would make every
        // canonical link a redirect.
        path.join(DIST, `${route.replace(/^\//, '')}.html`);
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, html, 'utf8');
  console.log(`  ${route.padEnd(44)} -> ${path.relative(DIST, out)}`);
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) =>
      `  <url>\n    <loc>${r === '/' ? SITE_URL + '/' : SITE_URL + r}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${
        r === '/' ? '1.0' : '0.8'
      }</priority>\n  </url>`
  )
  .join('\n')}
</urlset>
`;
await writeFile(path.join(DIST, 'sitemap.xml'), sitemap, 'utf8');

await writeFile(
  path.join(DIST, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  'utf8'
);

console.log(`\n  ${routes.length} routes, sitemap.xml and robots.txt written`);
