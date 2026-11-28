// The languages the site is published in. English lives at the root (/pricing); every other
// language has the same pages under its prefix (/de/pricing). Keep this in step with the app's
// languages (App/Localizable.xcstrings in the app repo).

export const LOCALES = {
  en: { prefix: '', hreflang: 'en', htmlLang: 'en', ogLocale: 'en_US', name: 'English', dateLocale: 'en-US' },
  de: { prefix: '/de', hreflang: 'de', htmlLang: 'de', ogLocale: 'de_DE', name: 'Deutsch', dateLocale: 'de-DE' },
  es: { prefix: '/es', hreflang: 'es', htmlLang: 'es', ogLocale: 'es_ES', name: 'Español', dateLocale: 'es-ES' },
  fr: { prefix: '/fr', hreflang: 'fr', htmlLang: 'fr', ogLocale: 'fr_FR', name: 'Français', dateLocale: 'fr-FR' },
  ja: { prefix: '/ja', hreflang: 'ja', htmlLang: 'ja', ogLocale: 'ja_JP', name: '日本語', dateLocale: 'ja-JP' },
  ko: { prefix: '/ko', hreflang: 'ko', htmlLang: 'ko', ogLocale: 'ko_KR', name: '한국어', dateLocale: 'ko-KR' },
  'pt-br': { prefix: '/pt-br', hreflang: 'pt-BR', htmlLang: 'pt-BR', ogLocale: 'pt_BR', name: 'Português (Brasil)', dateLocale: 'pt-BR' },
  ru: { prefix: '/ru', hreflang: 'ru', htmlLang: 'ru', ogLocale: 'ru_RU', name: 'Русский', dateLocale: 'ru-RU' },
  zh: { prefix: '/zh', hreflang: 'zh-Hans', htmlLang: 'zh-Hans', ogLocale: 'zh_CN', name: '简体中文', dateLocale: 'zh-CN' },
} as const;

export type Lang = keyof typeof LOCALES;
export const LANGS = Object.keys(LOCALES) as Lang[];
export const DEFAULT_LANG: Lang = 'en';

/** The language of a site path such as /de/pricing (English when there's no prefix). */
export function langFromPath(path: string): Lang {
  const first = (path.split('/')[1] ?? '').replace(/\.html$/, '');
  return (LANGS.find((l) => l !== 'en' && first === l) ?? 'en') as Lang;
}

/** A path without its language prefix: /de/pricing -> /pricing, /de -> /. */
export function stripLang(path: string): string {
  const lang = langFromPath(path);
  if (lang === 'en') return path || '/';
  const rest = path.slice(LOCALES[lang].prefix.length);
  return rest === '' ? '/' : rest;
}

/**
 * The same page in another language: localize('/pricing', 'de') -> '/de/pricing'. Leaves alone
 * anything that isn't a page on this site: other sites, mailto:, #anchors, and files like
 * /llms.txt or /og.png.
 */
export function localize(href: string, lang: Lang): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const [pathAndQuery, hash = ''] = href.split('#');
  const [path, query = ''] = pathAndQuery.split('?');
  if (/\.[a-z0-9]+$/i.test(path) || path.startsWith('/api/')) return href;
  const base = stripLang(path);
  const prefix = LOCALES[lang].prefix;
  const out = prefix ? (base === '/' ? prefix : prefix + base) : base;
  return out + (query ? `?${query}` : '') + (hash ? `#${hash}` : '');
}
