// Reports what's missing or out of date in the translations:
//  - English pages with no copy in a language (fix: node scripts/i18n-scaffold.mjs <lang>)
//  - translated pages whose English page has changed since (by last commit date)
//  - keys of src/i18n/en.ts that a language file doesn't have
//
//   npm run i18n:check

import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pagesDir = path.join(root, 'src', 'pages');
const LANGS = ['de', 'es', 'fr', 'ja', 'ko', 'pt-br', 'ru', 'zh'];
const SKIP = new Set(['404.astro']);

async function pages(dir, rel = '', top = true) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue;
    if (e.isDirectory()) {
      if (top && LANGS.includes(e.name)) continue;
      out.push(...(await pages(path.join(dir, e.name), path.join(rel, e.name), false)));
    } else if (e.name.endsWith('.astro') && !SKIP.has(path.join(rel, e.name))) out.push(path.join(rel, e.name));
  }
  return out;
}

const committed = (file) => {
  try {
    return Number(execFileSync('git', ['log', '-1', '--format=%ct', '--', file], { cwd: root, encoding: 'utf8' }).trim()) || 0;
  } catch {
    return 0;
  }
};

// Keys as dotted paths; arrays count as one value.
function keys(obj, prefix = '') {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' && !Array.isArray(v) ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`]);
}

// en.ts and the language files are TypeScript; strip the types so Node can load them.
async function loadDict(file) {
  const src = await fs.readFile(file, 'utf8');
  const js = src
    .replace(/^export type .*$/gm, '')
    .replace(/\((\w+): (?:number|string)(, \w+: (?:number|string))*\)/g, (m) => m.replace(/: (?:number|string)/g, ''))
    .replace(/ as const\b/g, '')
    .replace(/^const (\w+): \w+ =/m, 'const $1 =')
    .replace(/^import .*$/gm, '');
  const tmp = path.join(root, `.i18n-check-${path.basename(file, '.ts')}.mjs`);
  await fs.writeFile(tmp, js);
  try {
    return (await import(pathToFileURL(tmp).href + `?${Date.now()}`)).default;
  } finally {
    await fs.rm(tmp, { force: true });
  }
}

const english = await pages(pagesDir);
const enKeys = keys(await loadDict(path.join(root, 'src', 'i18n', 'en.ts')));
let problems = 0;

for (const lang of LANGS) {
  const notes = [];
  for (const page of english) {
    const target = path.join(pagesDir, lang, page);
    try {
      await fs.access(target);
    } catch {
      notes.push(`missing page: ${page}`);
      continue;
    }
    const en = committed(path.join('src', 'pages', page));
    const tr = committed(path.join('src', 'pages', lang, page));
    if (tr && en > tr) notes.push(`English changed since translated: ${page}`);
  }
  try {
    const have = new Set(keys(await loadDict(path.join(root, 'src', 'i18n', `${lang}.ts`))));
    const missing = enKeys.filter((k) => !have.has(k));
    if (missing.length) notes.push(`src/i18n/${lang}.ts is missing: ${missing.join(', ')}`);
  } catch (err) {
    notes.push(`src/i18n/${lang}.ts: ${err.code === 'ENOENT' ? 'missing' : err.message}`);
  }
  problems += notes.length;
  console.log(notes.length ? `${lang}:\n  ${notes.join('\n  ')}` : `${lang}: up to date`);
}
process.exitCode = problems ? 1 : 0;
