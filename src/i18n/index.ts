import en, { type UI } from './en';
import { LANGS, LOCALES, langFromPath, localize, stripLang, type Lang } from './locales';

export { LANGS, LOCALES, langFromPath, localize, stripLang, type Lang, type UI };

type DeepPartial<T> = T extends (...args: any[]) => any ? T : T extends readonly any[] ? T : T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;

// Every language file in this folder, by name (de.ts -> 'de'). A language without a file uses English.
const files = import.meta.glob<{ default: DeepPartial<UI> }>(['./*.ts', '!./en.ts', '!./index.ts', '!./locales.ts'], { eager: true });
const partials: Partial<Record<Lang, DeepPartial<UI>>> = {};
for (const [file, mod] of Object.entries(files)) {
  const lang = file.replace(/^\.\//, '').replace(/\.ts$/, '') as Lang;
  if (LANGS.includes(lang)) partials[lang] = mod.default;
}

function merge<T>(base: T, over: any): T {
  if (over === undefined || over === null) return base;
  if (typeof base !== 'object' || base === null || Array.isArray(base) || typeof over !== 'object' || Array.isArray(over)) return over as T;
  const out: any = { ...base };
  for (const k of Object.keys(over)) out[k] = merge((base as any)[k], over[k]);
  return out;
}

const cache = new Map<Lang, UI>();
/** The shared text in one language, with English for anything not yet translated. */
export function ui(lang: Lang): UI {
  if (!cache.has(lang)) cache.set(lang, lang === 'en' ? en : merge(en, partials[lang]));
  return cache.get(lang)!;
}

/** The language of the page being rendered, from its URL. */
export function pageLang(url: URL): Lang {
  return langFromPath(url.pathname);
}

/** Shorthand for components: the page's language, its text, and a link helper. */
export function useI18n(url: URL) {
  const lang = pageLang(url);
  return { lang, t: ui(lang), l: (href: string) => localize(href, lang) };
}
