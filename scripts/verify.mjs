import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const checks = [];
const check = (name, condition) => checks.push({ name, passed: Boolean(condition) });

const company = read('src/config/company.ts');
const enquiry = read('src/services/enquiryService.ts');
const app = read('src/App.tsx');
const footer = read('src/components/Footer.tsx');
const seo = read('src/components/SeoManager.tsx');
const prerender = read('src/prerender.tsx');
const env = read('.env.example');
const sourceFiles = fs.readdirSync(path.join(root, 'src'), { recursive: true })
  .filter((file) => /\.(ts|tsx)$/.test(file))
  .map((file) => path.join('src', file));
const allSource = sourceFiles.map(read).join('\n');
const missingImports = [];
for (const file of sourceFiles) {
  const contents = read(file);
  for (const match of contents.matchAll(/from\s+['\"](\.[^'\"]+)['\"]/g)) {
    const base = path.resolve(root, path.dirname(file), match[1]);
    const candidates = [base, `${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts'), path.join(base, 'index.tsx')];
    if (!candidates.some((candidate) => fs.existsSync(candidate))) missingImports.push(`${file}: ${match[1]}`);
  }
}

check('official email centralized', company.includes('simunelafrica@gmail.com'));
check('all three telephone numbers centralized', ['+256 701 869 351', '+256 753 546 166', '+256 757 611 729'].every((value) => company.includes(value)));
check('both WhatsApp destinations centralized', ['256701869351', '256753546166'].every((value) => company.includes(value)));
check('five confirmed office locations centralized', ['Kampala', 'Kyotera', 'Mutukula', 'Masaka', 'Malaba'].every((value) => company.includes(value)));
check('three enquiry subjects configured', ['New Logistics Quotation Request', 'New Commercial Trade Enquiry', 'New Website Contact Enquiry'].every((value) => enquiry.includes(value)));
check('Web3Forms endpoint configured', enquiry.includes('https://api.web3forms.com/submit'));
check('missing access key returns configuration error', enquiry.includes("code: 'configuration'"));
check('duplicate success window configured', enquiry.includes('DUPLICATE_WINDOW_MS'));
check('commercial trade route exists', app.includes("'/commercial-trade'") && app.includes('<CommercialTradePage'));
check('privacy and 404 routes exist', app.includes('<PrivacyPolicyPage') && app.includes('<NotFoundPage'));
check('footer links Privacy Policy', footer.includes("onNavigate('privacy')") || footer.includes("handleNav(e, 'privacy')"));
check('route-aware SEO and JSON-LD implemented', seo.includes('application/ld+json') && seo.includes('BreadcrumbList') && seo.includes("'Organization'"));
check('build renders React pages and generates crawl files', ['renderToString', 'sitemap.xml', 'robots.txt'].every((value) => prerender.includes(value)));
check('indexing requires an explicit opt-in', seo.includes('SITE_CONFIG.indexingEnabled') && env.includes('VITE_ALLOW_INDEXING="false"'));
check('official name is used in the application', company.includes('Simunel Africa Uganda Limited') && !/simunel africa limited/i.test(allSource));
check('required environment variables documented', ['VITE_SITE_URL', 'VITE_WEB3FORMS_ACCESS_KEY', 'VITE_GA_MEASUREMENT_ID'].every((value) => env.includes(value)));
check('no visible bracketed placeholder claims remain', !allSource.includes('[Placeholder]') && !allSource.includes('[Corridor details placeholder]'));
check('simulated legacy success messages removed', !allSource.includes('Enquiry recorded.') && !allSource.includes('Quotation request received.'));
check('all relative TypeScript imports resolve', missingImports.length === 0);

if (fs.existsSync('dist/index.html')) {
  const pages = fs.readdirSync('dist', { recursive: true }).filter((file) => file.endsWith('.html'));
  const titles = new Set();
  const html = pages.map((file) => read(path.join('dist', file)));
  check('the visible navbar displays the full company name on every page', html.every((document) => {
    const header = document.match(/<header\b[^>]*>[\s\S]*?<\/header>/)?.[0];
    const visibleText = header?.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');
    return visibleText?.includes('Simunel Africa Uganda Limited');
  }));
  check('all 15 built pages have a single H1 and a unique title', pages.length === 15 && html.every((document) => {
    const title = document.match(/<title>(.*?)<\/title>/)?.[1];
    if (!title || titles.has(title)) return false;
    titles.add(title);
    return (document.match(/<h1\b/g) || []).length === 1;
  }));
  check('all generated pages have parseable branded JSON-LD', html.every((document) => {
    try {
      const json = document.match(/<script id="simunel-structured-data" type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
      return JSON.parse(json)['@graph'].some((node) => node['@type'] === 'Organization' && node.name === 'Simunel Africa Uganda Limited');
    } catch {
      return false;
    }
  }));
  check('built pages have crawlable internal links', html.every((document) =>
    [...document.matchAll(/href="(\/[^"#?]*)"/g)].every(([, href]) => {
      const target = path.join('dist', href.slice(1));
      return fs.existsSync(target) && (fs.statSync(target).isFile() || fs.existsSync(path.join(target, 'index.html')));
    }),
  ));
  check('404 and unconfirmed service routes are noindex', ['404.html', ...pages.filter((file) => /^services[\\/].+[\\/]index\.html$/.test(file))].every((file) =>
    read(path.join('dist', file)).includes('name="robots" content="noindex, follow"'),
  ));
  check('generated HTML uses corrected branding', html.every((document) => !/simunel africa limited/i.test(document)));
  const canonicals = html.filter((document) => document.includes('name="robots" content="index, follow"'))
    .map((document) => document.match(/rel="canonical" href="([^"]+)"/)?.[1]);
  const sitemap = fs.existsSync('dist/sitemap.xml') ? read('dist/sitemap.xml') : '';
  check('indexable pages match the sitemap and robots declaration', canonicals.length
    ? canonicals.every(Boolean) && [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]).sort().join() === canonicals.sort().join()
      && read('dist/robots.txt').includes('/sitemap.xml')
    : !sitemap && !read('dist/robots.txt').includes('Sitemap:'));
}

for (const result of checks) console.log(`${result.passed ? 'PASS' : 'FAIL'}  ${result.name}`);
const failures = checks.filter((result) => !result.passed);
console.log(`\n${checks.length - failures.length}/${checks.length} checks passed.`);
if (failures.length) process.exitCode = 1;
