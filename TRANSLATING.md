# Translating the site

English pages live at the root (`/pricing`). Each other language has the same pages under its
prefix (`/de/pricing`), in `src/pages/<lang>/`, plus its shared text in `src/i18n/<lang>.ts`.

| Folder | Language | Tone (match the app) |
|---|---|---|
| `de` | German | formal: Sie |
| `es` | Spanish (neutral, for Spain and Latin America) | informal: tú |
| `fr` | French | formal: vous |
| `ja` | Japanese | です/ます in prose; plain noun phrases for UI labels and headings |
| `ko` | Korean | 합니다 style |
| `pt-br` | Brazilian Portuguese | você |
| `ru` | Russian | formal: вы |
| `zh` | Simplified Chinese | 你 (Apple's style) |

## Workflow

- **A new English page:** `npm run i18n:scaffold <lang>` copies every English page that a
  language doesn't have yet, with imports fixed, internal links pointing at that language,
  and shared text (`tr.site.minMacOS` and the like) in place. Then translate the copy.
- **A changed English page:** `npm run i18n:check` lists translated pages whose English page
  changed since, and dictionary keys a language is missing. Update the translation by hand,
  or re-scaffold the page (`npm run i18n:scaffold de pricing`, which overwrites it) and
  translate it again.
- `src/i18n/en.ts` holds the shared text. A language file has the same structure and is typed
  `const de: UI = { … }`, so an editor flags missing keys. Anything missing falls back to
  English at build time.

## What to translate

Everything a visitor reads, hears or sees in search results:

- `title` and `description` props, headings, paragraphs, lists, tables, buttons, captions.
- FAQ questions and answers, HowTo steps, breadcrumb names, JSON-LD text.
- `alt`, `aria-label` and `title` attributes.
- Text that scripts show (button labels and messages on `/buy`, `/thanks`, `/lost-key`).
- Both sides of `SITE.beta ? … : …`, so the page stays right if the setting changes.

Write for search, not word for word: titles and descriptions should use the words developers
in that language actually search for (for example, a Japanese developer searches for
「通信速度 制限」 or 「ネットワーク 遅延 シミュレート」 as well as "Network Link Conditioner").
Keep titles about the same length as the English ones (under about 60 characters, or about 30
for Chinese, Japanese and Korean), and descriptions under about 155 (about 80 for CJK).

## What stays as it is

- Code, commands, file paths, URLs, email addresses, JSON, the contents of `<CodeBlock code=…>`
  and `<pre>`/`<code>`, keyboard shortcuts, HTTP status codes.
- Names: Lagsmith, Lagsmith Pro, Apple product names (Mac, macOS, iOS, Xcode, Simulator,
  XCUITest), Network Link Conditioner, Charles Proxy, Proxyman, Claude Code, Cursor, Codex,
  MCP, HAR, Stripe, Paddle, Link, and the made-up apps (Pantry, Waypoint, Inkwell, Harbor Mail,
  Tempo, Pulse).
- **Preset names stay in English, as they do in the app:** No Throttling, Edge, 3G, DSL, LTE,
  WiFi, Very Bad Network, 100% Loss. Only translate words around them ("the 3G preset").
- Prices: `$39` stays in US dollars.
- Links: hrefs already point at the right language. Don't change them, and don't add links to
  English pages.
- Code structure: imports, component names and props, class names, `{expressions}`, the
  `lang`/`tr` lines the scaffold added.

## App and macOS wording

Use the app's own words for its features and buttons, so the site matches what people see:
look them up in the app's string catalog (`App/Localizable.xcstrings` in the app repo).

```sh
python3 -c "
import json, sys
c = json.load(open('/Users/shabbir/Dropbox/Xcode-Projects/InternetVariability/App/Localizable.xcstrings'))['strings']
for k, v in c.items():
    if sys.argv[1].lower() in k.lower():
        print(k, '=>', v.get('localizations', {}).get(sys.argv[2], {}).get('stringUnit', {}).get('value'))
" "Airplane" de
```

Catalog languages are `de es fr ja ko pt-BR ru zh-Hans`. For macOS itself (System Settings,
Privacy & Security, Applications, the menu bar), use Apple's official name in that language,
as the app does (German: Systemeinstellungen, Datenschutz & Sicherheit; Japanese: システム設定).

## Syntax traps

- In JavaScript strings delimited by `'…'`, never type an ASCII apostrophe: use ’ (U+2019).
  French and Italian elisions (l’app, d’un) are the usual culprit.
- In template literals (`` `…` ``), keep every `${…}` exactly as it is.
- FAQ answers are HTML (`set:html`): keep the `<a href=…>` tags, translate the link text.
- Use the language's own punctuation in prose: „…“ in German, « … » in French (with no-break
  spaces), 「…」 in Japanese, “…” in Chinese, «…» in Russian. Full-width punctuation (，。：)
  in Chinese and Japanese prose; ASCII inside code.

## Legal pages

Terms, Privacy and Refunds are translated in full, with this note as the first thing inside
the page's main text column (pointing at that page's English version):

```astro
<p class="muted legal-note">{tr.legalTranslationNote} <a href={'/terms'} hreflang="en">{tr.legalTranslationLink}</a></p>
```

(`href={'/terms'}` rather than `href="/terms"`, so the scaffold never turns it into a link to the
translated page.)
