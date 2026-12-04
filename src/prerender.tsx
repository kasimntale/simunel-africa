import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { renderToString } from 'react-dom/server';
import App, { parseLocation } from './App';
import { getSeo } from './components/SeoManager';
import { SERVICES } from './data/logisticsData';

const paths = [
  '/', '/about', '/services', '/commercial-trade', '/network', '/contact', '/quote', '/privacy',
  ...SERVICES.map(({ slug }) => `/services/${slug}`),
];
const template = readFileSync('dist/index.html', 'utf8');
const escape = (value: string) => value.replace(/[&<>"']/g, (char) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!,
);
const indexableUrls: string[] = [];

for (const pathname of [...paths, '/404']) {
  const seo = getSeo(parseLocation(pathname));
  if (seo.indexable) indexableUrls.push(seo.canonicalUrl);
  const head = [
    `<title>${escape(seo.title)}</title>`,
    ...Object.entries(seo.meta).filter(([, value]) => value).map(([key, value]) =>
      `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${escape(value)}">`,
    ),
    seo.canonicalUrl ? `<link rel="canonical" href="${escape(seo.canonicalUrl)}">` : '',
    `<script id="simunel-structured-data" type="application/ld+json">${seo.jsonLd.replace(/</g, '\\u003c')}</script>`,
  ].join('\n');
  const html = template
    .replace(/<title>.*?<\/title>|<meta (?:name="(?:description|robots|twitter:card)"|property="og:[^"]+")[^>]*>/g, '')
    .replace('</head>', () => `${head}\n</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${renderToString(<App pathname={pathname} />)}</div>`);
  const file = pathname === '/404' ? 'dist/404.html' : join('dist', pathname.slice(1), 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const homeUrl = indexableUrls[0];
if (homeUrl) {
  const sitemap = indexableUrls.map((url) => `  <url><loc>${escape(url)}</loc></url>`).join('\n');
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`);
}
writeFileSync('dist/robots.txt', homeUrl
  ? `User-agent: *\nAllow: /\nSitemap: ${homeUrl.replace(/\/$/, '')}/sitemap.xml\n`
  : 'User-agent: *\nAllow: /\n');

if (existsSync('src/assets')) cpSync('src/assets', 'dist/src/assets', { recursive: true });
