// Starts a translation: copies English pages into src/pages/<lang>/, ready to translate.
//
//   node scripts/i18n-scaffold.mjs de                 every page that has no German copy yet
//   node scripts/i18n-scaffold.mjs de pricing docs/faq  just these (overwrites them)
//
// Each copy has its imports fixed for the deeper folder, links to other pages pointing at the
// same language (/pricing -> /de/pricing), and the shared text (SITE.minMacOS and the like)
// taken from src/i18n/<lang>.ts. What's left is translating the page's own English text.

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pagesDir = path.join(root, 'src', 'pages');
const LANGS = ['de', 'es', 'fr', 'ja', 'ko', 'pt-br', 'ru', 'zh'];
// Pages that stay English only: data files, and the 404 page (one for the whole server).
const SKIP = new Set(['404.astro']);

const [lang, ...only] = process.argv.slice(2);
if (!LANGS.includes(lang)) {
  console.error(`usage: node scripts/i18n-scaffold.mjs <${LANGS.join('|')}> [page …]`);
  process.exit(1);
}
const prefix = `/${lang}`;

async function englishPages(dir = pagesDir, rel = '') {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const r = path.join(rel, entry.name);
    if (entry.isDirectory()) {
      if (!rel && LANGS.includes(entry.name)) continue;
      if (entry.name.startsWith('.')) continue;
      out.push(...(await englishPages(path.join(dir, entry.name), r)));
    } else if (entry.name.endsWith('.astro') && !SKIP.has(r)) out.push(r);
  }
  return out;
}

// /pricing -> /de/pricing and / -> /de; leaves files (/og.png), the API and other sites alone.
function localizeHref(href) {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const pathPart = href.split(/[?#]/)[0];
  if (/\.[a-z0-9]+$/i.test(pathPart) || pathPart.startsWith('/api/')) return href;
  if (LANGS.some((l) => pathPart === `/${l}` || pathPart.startsWith(`/${l}/`))) return href;
  return pathPart === '/' ? prefix + href.slice(1) : prefix + href;
}

function convert(source, depth) {
  let s = source;
  // One folder deeper: '../layouts/Base.astro' -> '../../layouts/Base.astro'.
  s = s.replace(/(from\s+['"])((?:\.\.\/)+)/g, (_m, a, dots) => `${a}../${dots}`);

  // Links: href="/x", href: '/x', and the page name sent with download clicks.
  s = s.replace(/(href\s*=\s*["'`]|href\s*:\s*["'`]|data-umami-event-page=["'])(\/[^"'`]*)/g, (_m, a, href) => a + localizeHref(href));
  // Checkout returns to this language's pages.
  s = s.replace(/fetch\('\/api\/checkout'/g, `fetch('/api/checkout?lang=${lang}'`);
  s = s.replace(/location\.href = `\/thanks/g, `location.href = \`${prefix}/thanks`);
  const paddleLocale = { 'pt-br': 'pt', zh: 'zh-Hans' }[lang] ?? lang;
  s = s.replace(/locale: 'en',/g, `locale: '${paddleLocale}',`);

  // Shared text in this language.
  s = s.replace(/\bSITE\.(minMacOS|betaPromise|betaSupporters|description|tagline)\b/g, 'tr.site.$1');
  s = s.replace(/\bappSchema\(\)/g, 'appSchema(lang)');
  s = s.replace(/\bsiteSchemas\(\)/g, 'siteSchemas(lang)');
  s = s.replace(/\breseller\(\)/g, 'reseller(lang)');
  s = s.replace(/\bcurrentPrice\(\)/g, 'currentPrice(new Date(), lang)');

  // Declare lang and tr after the imports.
  const rel = '../'.repeat(depth + 2);
  const fm = s.match(/^---\n([\s\S]*?)\n---/);
  if (fm) {
    const lines = fm[1].split('\n');
    let last = -1;
    // After the last line that ends an import (single- or multi-line).
    lines.forEach((line, i) => { if (/^import\s+['"]/.test(line) || /\bfrom\s+['"][^'"]+['"];?\s*$/.test(line)) last = i; });
    lines.splice(last + 1, 0, `import { ui, type Lang } from '${rel}i18n';`, `const lang: Lang = '${lang}';`, 'const tr = ui(lang);');
    s = s.replace(fm[0], `---\n${lines.join('\n')}\n---`);
  }
  return s;
}

const pages = only.length ? only.map((p) => (p.endsWith('.astro') ? p : `${p}.astro`)) : await englishPages();
let written = 0;
for (const page of pages) {
  const target = path.join(pagesDir, lang, page);
  if (!only.length) {
    try { await fs.access(target); continue; } catch {}
  }
  const source = await fs.readFile(path.join(pagesDir, page), 'utf8');
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, convert(source, page.split(path.sep).length - 1));
  written++;
}
console.log(`i18n-scaffold: ${written} page(s) copied to src/pages/${lang}/`);
