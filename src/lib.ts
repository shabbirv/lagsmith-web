import { SITE, currentPrice } from './config';
import { ui, LOCALES, localize, type Lang } from './i18n';

export interface QA { q: string; a: string }

export const faqSchema = (items: QA[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a },
  })),
});

export const appSchema = (lang: Lang = 'en') => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Lagsmith',
  operatingSystem: ui(lang).schema.operatingSystem,
  inLanguage: LOCALES[lang].hreflang,
  applicationCategory: 'DeveloperApplication',
  description: ui(lang).site.description,
  url: lang === 'en' ? SITE.url : SITE.url + localize('/', lang),
  image: `${SITE.url}/icon-512.png`,
  ...(SITE.downloadUrl ? { downloadUrl: SITE.downloadUrl } : {}),
  publisher: { '@id': `${SITE.url}/#organization` },
  offers: SITE.beta ? [
    { '@type': 'Offer', name: ui(lang).schema.betaOffer, price: '0', priceCurrency: SITE.price.currency, description: ui(lang).schema.betaOfferDescription },
  ] : [
    { '@type': 'Offer', name: ui(lang).schema.freeOffer, price: '0', priceCurrency: SITE.price.currency, description: ui(lang).schema.freeOfferDescription },
    { '@type': 'Offer', name: 'Lagsmith Pro', price: String(currentPrice().amount), priceCurrency: SITE.price.currency, description: ui(lang).schema.proOfferDescription },
  ],
});

export const siteSchemas = (lang: Lang = 'en') => [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: 'Lagsmith',
    legalName: SITE.legal.name,
    url: SITE.url,
    logo: `${SITE.url}/icon-512.png`,
    email: SITE.supportEmail,
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: SITE.supportEmail },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: 'Lagsmith',
    url: SITE.url,
    description: ui(lang).site.description,
    publisher: { '@id': `${SITE.url}/#organization` },
    inLanguage: LOCALES[lang].hreflang,
  },
];

export const howToSchema = (name: string, description: string, steps: { name: string; text: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name,
  description,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});
